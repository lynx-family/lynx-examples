// Copyright 2026 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.

/**
 * End-to-end standalone verification for publishable example packages.
 *
 * Mirrors how `agent-lynx examples init` consumes published tarballs:
 *   1. Packs the package via `pnpm pack`.
 *   2. Extracts the `.tgz` into an isolated temp directory outside the git
 *      workspace, removing prebuilt `dist*` directories and `CHANGELOG.md`,
 *      setting `"private": true`, and removing `"publishConfig"`.
 *   3. Runs `pnpm install --ignore-workspace`, `tsc -b --noEmit` (when
 *      `tsconfig.json` exists), `pnpm run build` (asserting fresh `dist/`
 *      output), and `pnpm run test` (when present).
 */

import { execFile, execFileSync } from "node:child_process";
import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const repoRoot = path.resolve(
  fileURLToPath(new URL("../..", import.meta.url)),
);

const dependencyFields = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies",
];

const fullSweepTriggerPaths = new Set([
  ".github/scripts/check-standalone-packages.mjs",
  ".github/workflows/ci.yml",
  ".nvmrc",
  "package.json",
  "pnpm-lock.yaml",
  "pnpm-workspace.yaml",
]);

function toSlug(name) {
  return Array.from(name.startsWith("@") ? name.slice(1) : name, ch => /[a-zA-Z0-9._-]/u.test(ch) ? ch : "-").join("");
}

async function runStep(command, args, cwd, extraEnv = {}) {
  try {
    return await execFileAsync(command, args, {
      cwd,
      env: {
        ...process.env,
        CI: "true",
        ...extraEnv,
      },
      maxBuffer: 32 * 1024 * 1024,
    });
  } catch (error) {
    const stdout = typeof error.stdout === "string" ? error.stdout.trim() : "";
    const stderr = typeof error.stderr === "string" ? error.stderr.trim() : "";
    const details = [stdout, stderr].filter(Boolean).join("\n");
    throw new Error(
      `Command "${command} ${args.join(" ")}" failed in ${cwd}:\n${details || error.message}`,
      { cause: error },
    );
  }
}

function resolveStandaloneAllowBuildArgs(standaloneDir) {
  const pnpmVersion = execFileSync("pnpm", ["--version"], {
    cwd: standaloneDir,
    encoding: "utf8",
  }).trim();
  const major = Number.parseInt(pnpmVersion.split(".")[0] ?? "", 10);
  if (!Number.isFinite(major) || major < 12) {
    return [];
  }
  const rawAllowBuilds = execFileSync(
    "pnpm",
    ["config", "get", "--location=project", "allowBuilds", "--json"],
    { cwd: repoRoot, encoding: "utf8" },
  ).trim();
  if (!rawAllowBuilds || rawAllowBuilds === "undefined") {
    return [];
  }
  const parsed = JSON.parse(rawAllowBuilds);
  if (!parsed || typeof parsed !== "object") {
    return [];
  }
  const args = [];
  for (const [pkg, allowed] of Object.entries(parsed)) {
    if (allowed === true) {
      args.push(`--allow-build=${pkg}`);
    } else if (allowed === false) {
      args.push(`--allow-build=!${pkg}`);
    }
  }
  return args;
}

async function verifyStandalonePackage({
  allowBuildArgs,
  packageDir,
  pnpmStoreDir,
  workRoot,
  workspaceTarballs,
}) {
  const sourceManifest = JSON.parse(
    await fsp.readFile(path.join(packageDir, "package.json"), "utf8"),
  );
  const pkgName = sourceManifest.name ?? path.basename(packageDir);
  const slug = toSlug(pkgName);
  const packDir = path.join(workRoot, "tarballs", slug);
  const extractDir = path.join(workRoot, "projects", slug);

  await fsp.mkdir(packDir, { recursive: true });
  await fsp.mkdir(extractDir, { recursive: true });
  await runStep("pnpm", ["pack", "--pack-destination", packDir], packageDir);

  const tarballs = (await fsp.readdir(packDir)).filter(file => file.endsWith(".tgz"));
  if (tarballs.length !== 1) {
    throw new Error(
      `Expected 1 packed tarball for ${pkgName}, found ${tarballs.length}.`,
    );
  }

  await runStep(
    "tar",
    [
      "-xzf",
      path.join(packDir, tarballs[0]),
      "-C",
      extractDir,
      "--strip-components=1",
    ],
    extractDir,
  );

  for (const entry of await fsp.readdir(extractDir)) {
    if (
      entry.toLowerCase() === "changelog.md"
      || entry === "dist"
      || entry.startsWith("dist-")
    ) {
      await fsp.rm(path.join(extractDir, entry), {
        recursive: true,
        force: true,
      });
    }
  }

  const sourceHasTsconfig = fs.existsSync(path.join(packageDir, "tsconfig.json"));
  const extractedTsconfigPath = path.join(extractDir, "tsconfig.json");
  if (sourceHasTsconfig && !fs.existsSync(extractedTsconfigPath)) {
    throw new Error(
      `${pkgName}: tsconfig.json exists in source but was omitted from the packed tarball (check package.json#files).`,
    );
  }

  const extractedPkgPath = path.join(extractDir, "package.json");
  const rewrittenManifest = JSON.parse(
    await fsp.readFile(extractedPkgPath, "utf8"),
  );
  rewrittenManifest.name = `standalone-${slug}`;
  rewrittenManifest.private = true;
  delete rewrittenManifest.publishConfig;

  for (const field of dependencyFields) {
    for (const depName of Object.keys(sourceManifest[field] ?? {})) {
      const depTarball = workspaceTarballs.get(depName);
      if (depTarball && rewrittenManifest[field] && depName in rewrittenManifest[field]) {
        rewrittenManifest[field][depName] = `file:${depTarball}`;
      }
    }
  }

  await fsp.writeFile(
    extractedPkgPath,
    `${JSON.stringify(rewrittenManifest, null, 2)}\n`,
    "utf8",
  );

  const installArgs = [
    "install",
    "--ignore-workspace",
    "--prefer-offline",
    "--no-frozen-lockfile",
    ...allowBuildArgs,
  ];
  if (pnpmStoreDir) {
    installArgs.push("--store-dir", pnpmStoreDir);
  }
  await runStep("pnpm", installArgs, extractDir);

  if (fs.existsSync(extractedTsconfigPath)) {
    const tscBin = path.join(
      extractDir,
      "node_modules",
      ".bin",
      process.platform === "win32" ? "tsc.cmd" : "tsc",
    );
    await runStep(tscBin, ["-b", "--noEmit"], extractDir);
  }

  if (typeof sourceManifest.scripts?.build !== "string") {
    throw new Error(`${pkgName}: package.json must define a "build" script.`);
  }
  await runStep("pnpm", ["run", "build"], extractDir);

  const distDir = path.join(extractDir, "dist");
  const distEntries = fs.existsSync(distDir)
    ? await fsp.readdir(distDir, { recursive: true, withFileTypes: true })
    : [];
  if (!distEntries.some(entry => entry.isFile())) {
    throw new Error(
      `${pkgName}: standalone "pnpm run build" did not emit any files into dist/.`,
    );
  }

  if (typeof sourceManifest.scripts?.test === "string") {
    await runStep("pnpm", ["run", "test"], extractDir, {
      CHOKIDAR_USEPOLLING: "1",
    });
  }
}

function selectTargetPackages({ allPublishable, baseSha, explicitPackages }) {
  if (explicitPackages.length > 0) {
    const requested = new Set(explicitPackages);
    return allPublishable.filter(
      pkg => requested.has(pkg.name) || requested.has(pkg.relDir),
    );
  }

  if (!baseSha) {
    return allPublishable;
  }

  const changedFiles = execFileSync(
    "git",
    ["diff", "--name-only", `${baseSha}...HEAD`],
    { cwd: repoRoot, encoding: "utf8" },
  )
    .trim()
    .split("\n")
    .filter(Boolean);

  if (changedFiles.length === 0) {
    return [];
  }

  if (changedFiles.some(file => fullSweepTriggerPaths.has(file))) {
    return allPublishable;
  }

  const selectedNames = new Set();
  for (const pkg of allPublishable) {
    if (changedFiles.some(file => file.startsWith(`${pkg.relDir}/`))) {
      selectedNames.add(pkg.name);
    }
  }

  let added = true;
  while (added) {
    added = false;
    for (const pkg of allPublishable) {
      if (selectedNames.has(pkg.name)) continue;
      for (const field of dependencyFields) {
        for (const depName of Object.keys(pkg.manifest[field] ?? {})) {
          if (selectedNames.has(depName)) {
            selectedNames.add(pkg.name);
            added = true;
          }
        }
      }
    }
  }

  return allPublishable.filter(pkg => selectedNames.has(pkg.name));
}

function parseCliArgs(argv) {
  let baseSha;
  let concurrency = 4;
  const explicitPackages = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--base") {
      baseSha = argv[i + 1];
      i += 1;
    } else if (arg === "--concurrency") {
      concurrency = Math.max(1, Number.parseInt(argv[i + 1] ?? "4", 10) || 4);
      i += 1;
    } else if (arg === "--package") {
      if (argv[i + 1]) explicitPackages.push(argv[i + 1]);
      i += 1;
    } else if (arg === "--all") {
      baseSha = undefined;
    }
  }

  return { baseSha, concurrency, explicitPackages };
}

async function mapConcurrent(items, concurrency, worker) {
  let index = 0;
  const failures = [];
  const count = Math.max(1, Math.min(concurrency, items.length));
  await Promise.all(
    Array.from({ length: count }, async () => {
      while (index < items.length) {
        const current = items[index];
        index += 1;
        try {
          await worker(current);
        } catch (error) {
          failures.push({ item: current, error });
        }
      }
    }),
  );
  return failures;
}

const { baseSha, concurrency, explicitPackages } = parseCliArgs(
  process.argv.slice(2),
);

const rawPackages = JSON.parse(
  execFileSync("pnpm", ["--recursive", "list", "--json", "--depth=-1"], {
    cwd: repoRoot,
    encoding: "utf8",
  }),
);

const pnpmStoreDir = execFileSync("pnpm", ["store", "path", "--silent"], {
  cwd: repoRoot,
  encoding: "utf8",
}).trim();

const allPublishable = rawPackages
  .filter(pkg => pkg.path && pkg.path !== repoRoot && pkg.private !== true)
  .map(pkg => {
    const relDir = path
      .relative(repoRoot, pkg.path)
      .split(path.sep)
      .join("/");
    const manifest = JSON.parse(
      fs.readFileSync(path.join(pkg.path, "package.json"), "utf8"),
    );
    return {
      manifest,
      name: manifest.name ?? path.basename(pkg.path),
      path: pkg.path,
      relDir,
    };
  });

const publishableByName = new Map(allPublishable.map(pkg => [pkg.name, pkg]));
const targets = selectTargetPackages({
  allPublishable,
  baseSha,
  explicitPackages,
});

if (targets.length === 0) {
  console.log("No publishable example packages affected; skipping standalone E2E check.");
  process.exit(0);
}

console.log(
  `Verifying ${targets.length} publishable example package(s) standalone (concurrency=${concurrency})...`,
);

const workRoot = await fsp.mkdtemp(
  path.join(os.tmpdir(), "lynx-examples-standalone-e2e-"),
);

try {
  const allowBuildArgs = resolveStandaloneAllowBuildArgs(workRoot);
  const workspaceTarballs = new Map();
  const sharedTarballDir = path.join(workRoot, "shared-workspace-deps");
  await fsp.mkdir(sharedTarballDir, { recursive: true });

  for (const target of targets) {
    for (const field of dependencyFields) {
      for (const [depName, spec] of Object.entries(target.manifest[field] ?? {})) {
        if (
          typeof spec === "string"
          && spec.startsWith("workspace:")
          && publishableByName.has(depName)
          && !workspaceTarballs.has(depName)
        ) {
          const depPkg = publishableByName.get(depName);
          if (
            typeof depPkg.manifest.scripts?.build === "string"
            && !fs.existsSync(path.join(depPkg.path, "dist"))
          ) {
            await runStep("pnpm", ["run", "build"], depPkg.path);
          }
          const depPackDir = path.join(sharedTarballDir, toSlug(depName));
          await fsp.mkdir(depPackDir, { recursive: true });
          await runStep(
            "pnpm",
            ["pack", "--pack-destination", depPackDir],
            depPkg.path,
          );
          const packed = (await fsp.readdir(depPackDir)).find(f => f.endsWith(".tgz"));
          if (packed) {
            workspaceTarballs.set(depName, path.join(depPackDir, packed));
          }
        }
      }
    }
  }

  let completed = 0;
  const failures = await mapConcurrent(targets, concurrency, async target => {
    const startedAt = Date.now();
    await verifyStandalonePackage({
      allowBuildArgs,
      packageDir: target.path,
      pnpmStoreDir,
      workRoot,
      workspaceTarballs,
    });
    completed += 1;
    const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(1);
    console.log(
      `  [${completed}/${targets.length}] PASS ${target.name} (${target.relDir}) in ${elapsedSec}s`,
    );
  });

  if (failures.length > 0) {
    console.error(
      `\nStandalone E2E verification failed for ${failures.length} of ${targets.length} package(s):`,
    );
    for (const { item, error } of failures) {
      console.error(`\n--- FAIL ${item.name} (${item.relDir}) ---\n${error.message}`);
    }
    process.exitCode = 1;
  } else {
    console.log(
      `Successfully verified ${targets.length} publishable example package(s) standalone.`,
    );
  }
} finally {
  await fsp.rm(workRoot, { recursive: true, force: true });
}

// Copyright 2026 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.

import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { blockedDomains, checkAssetUrls, gitEnvForCwd } from "./check-asset-urls.mjs";

const script = fileURLToPath(new URL("./check-asset-urls.mjs", import.meta.url));
const internalHost = ["tosv-sg", "tiktok-row", "org"].join(".");
const publicHost = "lf-lynx.tiktok-cdns.com";
const oldAsset = `https://${internalHost}/obj/lynx-artifacts-oss-sg/animax/showcase_url/logo.json`;

function fixture(t) {
  const cwd = mkdtempSync(path.join(tmpdir(), "asset-urls-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const env = gitEnvForCwd();
  const git = (...args) =>
    execFileSync("git", args, { cwd, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  git("init", "-q");
  const write = (file, content) => writeFileSync(path.join(cwd, file), content);
  return { cwd, write, git };
}

test("scans the requested repository even when Git variables point to another one", (t) => {
  const { cwd, write, git } = fixture(t);
  const { cwd: callerCwd } = fixture(t);
  const file = "animation with spaces.ts";
  write(file, `// AnimaX\nconst src = "${oldAsset}?token=value";\n`);
  git("add", "--", file);
  const result = spawnSync(process.execPath, [script], {
    cwd,
    encoding: "utf8",
    env: {
      ...gitEnvForCwd(),
      GIT_DIR: path.join(callerCwd, ".git"),
      GIT_WORK_TREE: callerCwd,
      GIT_INDEX_FILE: path.join(callerCwd, ".git", "index"),
    },
  });
  assert.equal(result.status, 1, result.stderr);
  assert.ok(result.stderr.includes(`"${file}":2: ${internalHost}`));
  assert.doesNotMatch(result.stderr, /logo\.json|token=value/);
  write(file, `const src = "${oldAsset.replace(internalHost, publicHost)}";\n`);
  assert.deepEqual(checkAssetUrls(cwd), []);
});

test("checks each configured rule, nested launch URLs, escaped URLs, and bare hosts", (t) => {
  const { cwd, write, git } = fixture(t);
  const file = "markup.lynxml";
  const blockedHosts = blockedDomains.flatMap((domain) => [domain, `sub.${domain}`]);
  const host = `one.${blockedDomains[0]}`;
  write(
    file,
    [
      ...blockedHosts.map((domain) => `<image src="https://${domain}/asset.png" />`),
      `<image src="//${host.toUpperCase()}.:443/image.png" />`,
      `lynx://example?url=${encodeURIComponent(`https://${host}/asset.png`)}`,
      `https:\\/\\/${host}\\/asset.png`,
      `HOST=${host}`,
      `https://example.com/${host}?filename=${host}`,
      `https://${host}.example.com/asset`,
      `https://${host}@example.com/asset`,
    ].join("\n"),
  );
  git("add", "--", file);
  assert.deepEqual(
    checkAssetUrls(cwd),
    [...blockedHosts, host, host, host, host].map((hostname, index) => ({ file, line: index + 1, hostname })),
  );
});

test("blocks internal endpoints and the employee tenant without blocking public hosts", (t) => {
  const { cwd, write, git } = fixture(t);
  const file = "references.md";
  const internalSuffix = ["bytedance", "net"].join(".");
  const rowOrg = ["tiktok-row", "org"].join(".");
  const rowNet = ["tiktok-row", "net"].join(".");
  const internalHosts = [
    `cdn-tos-cn.${internalSuffix}`,
    `lf0-fast-deliver-inner.${internalSuffix}`,
    ["tosv", "byted", "org"].join("."),
    ["bytedance", "larkoffice", "com"].join("."),
    `tosv-eu.${rowOrg}`,
    `tosv-us-ttp.${rowNet}`,
    `other.${rowOrg}`,
    `tosv-eu.extra.${rowOrg}`,
    ["tosv-cn", "byted", "org"].join("."),
  ];
  const allowedHosts = [
    "lf3-static.bytednsdoc.com",
    publicHost,
    "open.feishu.cn",
    `tosv-eu.${rowOrg}.example.com`,
  ];
  write(file, [...internalHosts, ...allowedHosts].map((host) => `https://${host}/reference`).join("\n"));
  git("add", "--", file);
  assert.deepEqual(checkAssetUrls(cwd), internalHosts.map((hostname, index) => ({ file, line: index + 1, hostname })));
});

test("checks tracked text files without following symlinks or scanning untracked files", (t) => {
  const { cwd, write, git } = fixture(t);
  write("config.jsonc", `${oldAsset}\n`);
  write("binary.png", `${oldAsset}\n`);
  write("deleted.md", `${oldAsset}\n`);
  symlinkSync("config.jsonc", path.join(cwd, "link.ts"));
  git("add", "--", "config.jsonc", "binary.png", "deleted.md", "link.ts");
  rmSync(path.join(cwd, "deleted.md"));
  write("untracked.md", oldAsset);
  assert.deepEqual(checkAssetUrls(cwd), [{ file: "config.jsonc", line: 1, hostname: internalHost }]);
});

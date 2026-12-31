import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

for (
  const [mode, output] of [
    ["querycomponent", "dist"],
    ["fetchbundle", "dist-fetchbundle"],
    ["local", "dist"],
    ["explorer", "dist-explorer"],
  ]
) {
  test(`build:${mode} selects its own entries despite inherited Explorer flags`, (t) => {
    // Start clean without disturbing the package's release artifacts.
    const cwd = mkdtempSync(join(process.cwd(), ".build-test-"));
    t.after(() => rmSync(cwd, { recursive: true, force: true }));
    for (
      const file of [
        "package.json",
        "scripts",
        "src",
        "demo-config.js",
        "tsconfig.json",
        "rsbuild.config.ts",
        "rsbuild.config.producer.js",
      ]
    ) {
      cpSync(file, join(cwd, file), { recursive: true });
    }
    const build = (target) => {
      const explorer = target === "explorer";
      execFileSync("pnpm", ["run", `build:${target}`], {
        cwd,
        env: {
          ...process.env,
          ENV: explorer ? "" : "lynx-explorer",
          LYNX_EXPLORER_BUILD: explorer ? "0" : "1",
        },
        stdio: "inherit",
      });
    };

    build(mode);
    const explorer = mode === "explorer";
    const built = (file) => existsSync(join(cwd, output, file));
    const checkOutput = () => {
      assert.ok(built("main.lynx.bundle"));
      const chunk = "async/src_MyLazyBundle.tsx.bundle";
      assert.ok(built(chunk));
      const entry = readFileSync(join(cwd, output, "main.lynx.bundle"));
      const prefix = explorer
        ? "file://lynx?local://showcase/lazy-bundle/"
        : `https://lynxjs.org/lynx-examples/lazy-bundle/${output}/`;
      assert.ok(entry.includes(prefix), `Missing chunk prefix ${prefix}`);
      assert.ok(entry.includes(chunk), `Missing chunk reference ${chunk}`);
      assert.equal(built("standalone.lynx.bundle"), !explorer);
      assert.equal(built("producer/MyLazyBundle.lynx.bundle"), !explorer);
    };
    checkOutput();
    if (explorer) {
      for (const other of ["querycomponent", "local"]) {
        build(other);
        checkOutput();
      }
    }
  });
}

// Copyright 2026 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.

import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const domainsFile = ".github/scripts/blocked-domains.txt";
export const blockedDomains = readFileSync(new URL("./blocked-domains.txt", import.meta.url), "utf8")
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean);

const textExtensions = new Set(
  (".bs .cjs .css .cts .html .js .json .jsonc .jsx .less .lynxml .md .mdx .mjs .mts .py "
    + ".scss .sh .styl .svg .toml .ts .tsx .txt .xml .yaml .yml").split(" "),
);
const textNames = new Set([".editorconfig", ".npmrc", "LICENSE", "NOTICE", "commit-msg", "pre-commit"]);

// Reference matching follows lynx-website-infra/scripts/ci/check-asset-urls.mjs.
// Consume a whole URL so domain-like paths are not mistaken for hostnames.
const urlPrefix = /(?:(?<![a-z0-9+.-])[a-z][a-z0-9+.-]*:\/\/|\/\/(?![a-z][a-z0-9+.-]*:\/\/))/;
const urlBody = /(?:\[[a-f0-9.]*:[a-f0-9:.]*\]|[^\s"'<>`\\)\]{}])+/;
const bareHostname = /(?<![\w.-])\.?[\w-]+(?:\.[\w-]+)+\.?(?![\w.-])/;
const referencePattern = new RegExp(`${urlPrefix.source}${urlBody.source}|${bareHostname.source}`, "gi");
const urlStartPattern = /^(?:[a-z][a-z0-9+.-]*:)?\/\//i;

function* referenceHostnames(reference) {
  const candidates = [reference];
  for (const candidate of candidates) {
    const value = candidate.replace(/[.,;:!?]+$/, "");
    if (!urlStartPattern.test(value)) {
      yield value.toLowerCase().replace(/^\./, "");
      continue;
    }
    const href = value.startsWith("//") ? `https:${value}` : value;
    const url = URL.parse(href);
    let hostname = url?.hostname;
    let params = url?.searchParams;
    if (!url) {
      // Ports can be templated; a broken authority can still carry a resource URL.
      const authority = href.replace(urlStartPattern, "").split(/[/?#]/, 1)[0];
      const host = authority.slice(authority.lastIndexOf("@") + 1).split(":", 1)[0];
      hostname = URL.parse(`https://${host}`)?.hostname;
      const beforeFragment = href.split("#", 1)[0];
      const query = beforeFragment.indexOf("?");
      params = new URLSearchParams(query < 0 ? "" : beforeFragment.slice(query + 1));
    }
    if (hostname) yield hostname.toLowerCase().replace(/\.$/, "");
    for (const parameter of params.values()) {
      if (urlStartPattern.test(parameter)) candidates.push(parameter);
    }
  }
}

function* blockedReferences(content) {
  for (const [index, line] of content.split(/\r?\n/).entries()) {
    for (const [reference] of line.replace(/\\\//g, "/").matchAll(referencePattern)) {
      for (const hostname of referenceHostnames(reference)) {
        if (blockedDomains.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`))) {
          yield { line: index + 1, hostname };
        }
      }
    }
  }
}

export function gitEnvForCwd() {
  // Git hooks can export variables that take precedence over cwd.
  const env = { ...process.env };
  const variables = execFileSync("git", ["rev-parse", "--local-env-vars"], { encoding: "utf8" });
  for (const variable of variables.trim().split(/\r?\n/)) delete env[variable];
  return env;
}

export function checkAssetUrls(cwd) {
  const files = execFileSync("git", ["ls-files", "-z", "--deduplicate"], {
    cwd,
    encoding: "utf8",
    env: gitEnvForCwd(),
  })
    .split("\0").filter(Boolean);
  const violations = [];
  for (const file of files) {
    if (file === domainsFile) continue;
    if (!textExtensions.has(path.extname(file).toLowerCase()) && !textNames.has(path.basename(file))) continue;

    let content;
    try {
      const absolute = path.join(cwd, file);
      if (!lstatSync(absolute).isFile()) continue;
      content = readFileSync(absolute, "utf8");
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw new Error(`Could not read ${JSON.stringify(file)}`, { cause: error });
    }
    for (const { line, hostname } of blockedReferences(content)) {
      violations.push({ file, line, hostname });
    }
  }
  return violations;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length !== 2) {
    console.error("Usage: node .github/scripts/check-asset-urls.mjs");
    process.exitCode = 1;
  } else {
    const violations = checkAssetUrls(process.cwd());
    if (violations.length === 0) {
      console.log("[asset-urls] success: no blocked references");
    } else {
      console.error("References to blocked domains. Use a public URL instead:");
      for (const { file, line, hostname } of violations.slice(0, 200)) {
        console.error(`  - ${JSON.stringify(file)}:${line}: ${hostname}`);
      }
      if (violations.length > 200) console.error(`  ... and ${violations.length - 200} more`);
      process.exitCode = 1;
    }
  }
}

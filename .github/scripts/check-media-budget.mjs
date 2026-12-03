// Copyright 2026 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.

import { execFileSync } from "node:child_process";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

/**
 * Enforce repository-local media budgets between two committed Git trees.
 *
 * Evaluate final blobs rather than worktree files or diff byte deltas. A
 * synthetic PR merge compares against its first parent, and identical new
 * blobs count only once. Adapted from lynx-website's Media Budget CI, with
 * stricter limits and replacement accounting for API-focused examples.
 */
const KIB = 1024;
const MIB = 1024 * KIB;

/** Budget policy in bytes; exported so tests exercise the exact boundaries. */
export const limits = {
  warning: 10 * KIB,
  file: 32 * KIB,
  total: 64 * KIB,
};

/** Versioned policy evaluated from the head commit, never from the worktree. */
export const allowlistPath = ".github/scripts/media-budget-allowlist.json";

/** Repository file extensions treated as media by this policy. */
const mediaExtensions = new Set(
  (
    ".aac .apng .avi .avif .bmp .eot .flac .gif .ico .jpeg .jpg .m4a "
    + ".m4v .mkv .mov .mp3 .mp4 .ogg .otf .pdf .png .psd .svg .tif .tiff .ttf "
    + ".wav .webm .webp .woff .woff2 "
    // Web-deliverable 3D media and related textures.
    + ".glb .gltf .drc .usd .usda .usdc .usdz .fbx .obj .mtl .dae .abc "
    + ".stl .ply .3mf .ktx .ktx2 .basis .dds .hdr .exr .3dm "
    // Authoring/source assets must also count when committed.
    + ".blend .c4d .ma .mb .max .skp .step .stp .iges .igs .dwg .dxf .ifc"
  ).split(" "),
);

/** Match extensions case-insensitively while Git paths always use `/`. */
const isMedia = (file) => mediaExtensions.has(path.posix.extname(file).toLowerCase());

/**
 * Only regular Git blobs carry media payloads: 100644 and 100755.
 * Symlinks and submodules cannot be budget inputs or allowlist targets.
 */
const regularFile = (entry) => entry && /^100(644|755)$/.test(entry.mode);

/** Run Git in a fixed checkout and preserve stderr for configuration failures. */
function git(cwd, args) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 64 * MIB,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

/** Resolve a ref to a commit, rejecting missing refs and path revisions. */
function commit(cwd, ref) {
  return git(cwd, [
    "rev-parse",
    "--verify",
    "--end-of-options",
    `${ref}^{commit}`,
  ]).trim();
}

/**
 * Read one recursive Git tree into path -> blob metadata.
 *
 * NUL-delimited output preserves filenames with spaces and newlines. Retain
 * symlink blobs so callers can reject them by mode rather than extension.
 */
function readTree(cwd, ref) {
  const entries = new Map();
  for (const record of git(cwd, ["ls-tree", "-r", "-l", "-z", ref]).split("\0")) {
    if (!record) continue;
    const separator = record.indexOf("\t");
    if (separator < 0) throw new Error("Malformed Git tree record");
    const [mode, type, oid, size] = record
      .slice(0, separator)
      .trim()
      .split(/\s+/);
    if (type !== "blob") continue;
    entries.set(record.slice(separator + 1), { mode, oid, size: Number(size) });
  }
  return entries;
}

/**
 * Validate reviewed path + blob OID exceptions from the head tree.
 *
 * Exact paths keep one allowlisted duplicate from exempting another path.
 * Exact OIDs require a new review for content replacements. Deleted or changed
 * exceptions fail as stale policy instead of silently remaining allowlisted.
 */
export function validateAllowlist(value, headTree) {
  if (!Array.isArray(value)) throw new Error("Allowlist must be an array");
  const entries = new Map();
  for (const entry of value) {
    if (
      !entry
      || typeof entry !== "object"
      || Object.keys(entry).sort().join(",") !== "blobOid,issue,path,reason"
      || typeof entry.path !== "string"
      || !entry.path
      || entry.path.includes("\\")
      || path.posix.isAbsolute(entry.path)
      || entry.path.split("/").some((part) => !part || part === "." || part === "..")
      || !isMedia(entry.path)
      || typeof entry.blobOid !== "string"
      || !/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(entry.blobOid)
      || typeof entry.reason !== "string"
      || !entry.reason.trim()
    ) {
      throw new Error(
        "Malformed allowlist entry: expected path, blobOid, reason, issue",
      );
    }
    let issue;
    try {
      issue = new URL(entry.issue);
    } catch {
      throw new Error(
        `Invalid issue/decision URL for ${JSON.stringify(entry.path)}`,
      );
    }
    if (
      typeof entry.issue !== "string"
      || issue.protocol !== "https:"
      || issue.username
      || issue.password
    ) {
      throw new Error(
        `Invalid issue/decision URL for ${JSON.stringify(entry.path)}`,
      );
    }
    if (entries.has(entry.path)) {
      throw new Error(`Duplicate allowlist path: ${JSON.stringify(entry.path)}`);
    }
    const actual = headTree.get(entry.path);
    if (!regularFile(actual) || actual.oid !== entry.blobOid) {
      throw new Error(
        `Stale allowlist entry: ${JSON.stringify(entry.path)}; remove or re-review it`,
      );
    }
    entries.set(entry.path, entry);
  }
  return entries;
}

/**
 * Calculate the budget impact of final media blobs introduced by head vs base.
 *
 * New paths may reuse regular-file blobs anywhere in base, even from non-media
 * paths. Existing paths with changed payloads are always budgeted. Group
 * budgeted content by OID to count duplicates once. An exception removes only
 * its exact path; unapproved paths using that blob remain budgeted.
 */
export function checkBudget(cwd, baseRef, headRef) {
  const base = readTree(cwd, commit(cwd, baseRef));
  const head = readTree(cwd, commit(cwd, headRef));
  const policy = head.get(allowlistPath);
  if (!regularFile(policy)) {
    throw new Error(`Missing regular allowlist file in head: ${allowlistPath}`);
  }
  const exceptions = validateAllowlist(
    JSON.parse(git(cwd, ["cat-file", "blob", policy.oid])),
    head,
  );
  const existing = new Set(
    [...base.values()].filter(regularFile).map((entry) => entry.oid),
  );
  const blobs = new Map();
  let reusedPaths = 0;
  for (const [file, entry] of head) {
    const previous = base.get(file);
    if (
      !regularFile(entry)
      || !isMedia(file)
      || (regularFile(previous) && previous.oid === entry.oid)
    ) continue;
    if (!previous && existing.has(entry.oid)) {
      reusedPaths++;
      continue;
    }
    if (!blobs.has(entry.oid)) {
      blobs.set(entry.oid, {
        oid: entry.oid,
        size: entry.size,
        paths: [],
        exemptPaths: [],
      });
    }
    const blob = blobs.get(entry.oid);
    (exceptions.has(file) ? blob.exemptPaths : blob.paths).push(file);
  }
  const total = [...blobs.values()].reduce(
    (sum, blob) => sum + (blob.paths.length ? blob.size : 0),
    0,
  );
  return {
    blobs: [...blobs.values()],
    exceptions: [...exceptions.values()].map((entry) => ({
      ...entry,
      size: head.get(entry.path).size,
    })),
    reusedPaths,
    total,
    failed: total > limits.total
      || [...blobs.values()].some(
        (blob) => blob.paths.length && blob.size > limits.file,
      ),
  };
}

/** Render binary sizes while retaining exact byte values in reports. */
const formatSize = (bytes) =>
  bytes < MIB
    ? `${(bytes / KIB).toFixed(1)} KiB`
    : `${(bytes / MIB).toFixed(2)} MiB`;
const escapeMessage = (value) => value.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
const escapeProperty = (value) => escapeMessage(value).replaceAll(":", "%3A").replaceAll(",", "%2C");

/** Create a GitHub annotation without allowing path/message injection. */
export function annotation(level, message, file) {
  return `::${level}${file ? ` file=${escapeProperty(file)}` : ""}::${escapeMessage(message)}`;
}

/** Report new blobs, approved exceptions, and GitHub warning/error annotations. */
export function formatReport(result) {
  const lines = ["Media budget report:"];
  for (const blob of result.blobs) {
    lines.push(
      `  ${formatSize(blob.size)} (${blob.size} bytes) ${blob.oid.slice(0, 12)}`,
    );
    for (const file of blob.paths) {
      lines.push(`    ${JSON.stringify(file)}`);
      const remedy = "Use an immutable CDN URL by default, or optimize the asset. See CONTRIBUTING.md#media-assets.";
      if (blob.size > limits.file) {
        lines.push(
          annotation(
            "error",
            `${file}: ${formatSize(blob.size)} (${blob.size} bytes) exceeds the ${
              formatSize(limits.file)
            } per-file limit. ${remedy}`,
            file,
          ),
        );
      } else if (blob.size > limits.warning) {
        lines.push(
          annotation(
            "warning",
            `${file}: ${formatSize(blob.size)} (${blob.size} bytes) exceeds the ${
              formatSize(limits.warning)
            } warning threshold. ${remedy}`,
            file,
          ),
        );
      }
    }
    for (const file of blob.exemptPaths) {
      lines.push(`    ${JSON.stringify(file)} (allowlisted path)`);
    }
  }
  for (const entry of result.exceptions) {
    lines.push(
      `  Exception: ${JSON.stringify(entry.path)} ${formatSize(entry.size)} ${entry.blobOid}; ${
        JSON.stringify(entry.reason)
      }; ${JSON.stringify(entry.issue)}`,
    );
  }
  if (!result.blobs.length) lines.push("  No new media blobs.");
  lines.push(
    `Budgeted new media: ${result.blobs.filter((blob) => blob.paths.length).length} unique blob(s), ${
      formatSize(result.total)
    } (${result.total} bytes).`,
    `Reused media: ${result.reusedPaths} changed path(s), excluded.`,
  );
  if (result.total > limits.total) {
    lines.push(
      annotation(
        "error",
        `New media totals ${formatSize(result.total)} (${result.total} bytes), exceeding the ${
          formatSize(limits.total)
        } change budget. Use an immutable CDN URL, optimize, or request a reviewed path + blobOid exception. See CONTRIBUTING.md#media-assets.`,
      ),
    );
  }
  lines.push(result.failed ? "[media-budget] failed" : "[media-budget] success");
  return lines.join("\n");
}

/** Budget violations exit 1; invalid Git refs or policy exit 2. */
if (
  process.argv[1]
  && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  try {
    if (process.argv.length !== 4) {
      throw new Error(
        "Usage: node .github/scripts/check-media-budget.mjs <base-ref> <head-ref>",
      );
    }
    const result = checkBudget(process.cwd(), ...process.argv.slice(2));
    console.log(formatReport(result));
    process.exitCode = result.failed ? 1 : 0;
  } catch (error) {
    console.error(
      annotation("error", `Media budget configuration/Git error: ${error.message}`),
    );
    process.exitCode = 2;
  }
}

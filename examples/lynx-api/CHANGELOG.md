# @lynx-example/lynx-api

## 0.2.3

### Patch Changes

- 8ead97e: Add missing `description` metadata to published example `package.json` manifests.
- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.

## 0.2.2

### Patch Changes

- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.

## 0.2.1

### Patch Changes

- 3864984: Pin asset filename content hash to 8 characters so prebuilt bundles reference the same asset URLs published on lynxjs.org.

## 0.2.0

### Minor Changes

- 74c7cb1: Use the binary template for web platform bundle

  Since https://github.com/lynx-family/lynx-website/pull/1235 upgraded the @lynx-js/web-core of the lynx website, now we are able to use the new binary template for web platform.

## 0.1.12

### Patch Changes

- 1553efd: Build with Rsbuild and `pluginLynx` instead of Rspeedy. The entry keeps its `main` name, so the artifact names are unchanged.
- 1553efd: Upgrade the Lynx dependencies to their latest releases.

## 0.1.11

### Patch Changes

- 39c8c27: Upgrade Lynx packages to the latest release and move the remaining canary pins onto the catalog.

## 0.1.10

### Patch Changes

- 8bbdca3: Upgrade shared Lynx and Rspeedy build dependencies.

## 0.1.9

### Patch Changes

- 4d01baa: Update Lynx Dependencies

## 0.1.8

### Patch Changes

- a16f885: Upgrade Lynx packages to latest:

  - `@lynx-js/react`: `0.117.0` → `0.120.0`
  - `@lynx-js/react-umd`: `0.117.1` → `0.120.0`
  - `@lynx-js/react-rsbuild-plugin`: `0.13.0` → `0.16.1`
  - `@lynx-js/rspeedy`: `0.13.6` → `0.14.3`
  - `@lynx-js/template-webpack-plugin`: `0.10.6` → `0.11.0`
  - `@lynx-js/external-bundle-rsbuild-plugin`: `0.1.0` → `0.1.1`
  - `@lynx-js/lynx-bundle-rslib-config`: `0.3.0` → `0.3.2`
  - `@lynx-js/web-core`: `^0.19.8` → `^0.20.3`
  - `@lynx-js/web-elements`: `^0.11.3` → `^0.12.1`

  Migrate `@lynx-example/react-container` to the new `@lynx-js/web-core` entry points (`./client`) and use `createElement('lynx-view', ...)` instead of the JSX intrinsic, which is no longer auto-augmented.

## 0.1.7

### Patch Changes

- b5eedc8: feat: add environments config for web bundle

## 0.1.6

### Patch Changes

- 51dd423: Upgrade ReactLynx version to 0.115 minor version

## 0.1.5

### Patch Changes

- 8b73c55: unify @lynx-js/types version.

## 0.1.4

### Patch Changes

- d5e1943: set filename to '[name].[platform].bundle' to eliminate difference between different versions.

## 0.1.3

### Patch Changes

- 4146aae: Publish with npm trusted publishing

## 0.1.2

### Patch Changes

- ac0e23b: Bump `@lynx-js/types` 3.4.11

## 0.1.1

### Patch Changes

- 7476ef0: Add `requestAnimationFrame`.

## 0.1.0

### Patch Changes

- Add `requestAnimationFrame` API demo.

# @lynx-example/performance-api

## 0.8.2

### Patch Changes

- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.

## 0.8.1

### Patch Changes

- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.

## 0.8.0

### Minor Changes

- 74c7cb1: Use the binary template for web platform bundle

  Since https://github.com/lynx-family/lynx-website/pull/1235 upgraded the @lynx-js/web-core of the lynx website, now we are able to use the new binary template for web platform.

## 0.7.5

### Patch Changes

- 1553efd: Build with Rsbuild and `pluginLynx` instead of Rspeedy. The entry keeps its `main` name, so the artifact names are unchanged.
- 1553efd: Upgrade the Lynx dependencies to their latest releases.

## 0.7.4

### Patch Changes

- 39c8c27: Upgrade Lynx packages to the latest release and move the remaining canary pins onto the catalog.

## 0.7.3

### Patch Changes

- 8bbdca3: Upgrade shared Lynx and Rspeedy build dependencies.

## 0.7.2

### Patch Changes

- 4d01baa: Update Lynx Dependencies

## 0.7.1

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

## 0.7.0

### Minor Changes

- c842f55: Replace `MetricFcpEntry` with `MetricFspEntry` since `MetricFcpEntry` has been deprecated in Lynx 3.7.

## 0.6.6

### Patch Changes

- 51dd423: Upgrade ReactLynx version to 0.115 minor version

## 0.6.5

### Patch Changes

- 8b73c55: unify @lynx-js/types version.

## 0.6.4

### Patch Changes

- d5e1943: set filename to '[name].[platform].bundle' to eliminate difference between different versions.

## 0.6.3

### Patch Changes

- 4146aae: Publish with npm trusted publishing

## 0.6.2

### Patch Changes

- c952442: Add `LazyBundleEntry` and `ReloadBundleEntry`.
- ac0e23b: Bump `@lynx-js/types` 3.4.11

## 0.6.1

### Patch Changes

- 6076257: Remove TTI entry and related code

## 0.6.0

### Minor Changes

- 09fd471: Bump React v0.109.0 with Rspeedy v0.9.7

### Patch Changes

- f1d4d6e: Fix TypeScript errors.

## 0.5.0

### Minor Changes

- 97de59b: Upgrade to Rspeedy v0.9.3.

## 0.4.0

### Minor Changes

- df7bb3d: Upgrade to Rspeedy v0.9.0.

## 0.3.1

### Patch Changes

- a444bf2: Optimize performance monitoring code conventions

## 0.3.0

### Minor Changes

- b0f16b3: Bump to `@lynx-js/rspeedy` v0.8.2 with `@lynx-js/react` v0.105.0

## 0.2.0

### Minor Changes

- 6739e06: Add `repository` to `package.json`.

## 0.1.1

### Patch Changes

- a9be64f: feat: add simple demo for performanceobserver

## 0.1.0

### Minor Changes

- d2aabf6: feat: update @lynx-js/react from "^0.103.3" to "^0.104.1", @lynx-js/react-rsbuild-plugin and @lynx-js/rspeedy to "^0.8.1".

## 0.0.2

### Patch Changes

- 88f6ddb: fix: PipelineEntryExample add myNamePipeline.

## 0.0.1

### Patch Changes

- 248692f: feat: add init and performance-apis doc demo

## 0.0.2

### Patch Changes

- Add demo for 'init' PerfomranceEntry. And demo for PerformanceObserver. And demo for performance guide.

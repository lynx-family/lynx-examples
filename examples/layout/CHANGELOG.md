# @lynx-example/layout

## 0.7.3

### Patch Changes

- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.

## 0.7.2

### Patch Changes

- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.

## 0.7.1

### Patch Changes

- 933d1e9: Fix typos in the alignment example.

## 0.7.0

### Minor Changes

- 74c7cb1: Use the binary template for web platform bundle

  Since https://github.com/lynx-family/lynx-website/pull/1235 upgraded the @lynx-js/web-core of the lynx website, now we are able to use the new binary template for web platform.

## 0.6.10

### Patch Changes

- 1553efd: Build with Rsbuild and `pluginLynx` instead of Rspeedy. The entry keeps its `main` name, so the artifact names are unchanged.
- 1553efd: Upgrade the Lynx dependencies to their latest releases.

## 0.6.9

### Patch Changes

- 39c8c27: Upgrade Lynx packages to the latest release and move the remaining canary pins onto the catalog.

## 0.6.8

### Patch Changes

- 8bbdca3: Upgrade shared Lynx and Rspeedy build dependencies.

## 0.6.7

### Patch Changes

- 4d01baa: Update Lynx Dependencies

## 0.6.6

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

## 0.6.5

### Patch Changes

- 51dd423: Upgrade ReactLynx version to 0.115 minor version

## 0.6.4

### Patch Changes

- 8b73c55: unify @lynx-js/types version.

## 0.6.3

### Patch Changes

- d5e1943: set filename to '[name].[platform].bundle' to eliminate difference between different versions.

## 0.6.2

### Patch Changes

- 4146aae: Publish with npm trusted publishing

## 0.6.1

### Patch Changes

- ac0e23b: Bump `@lynx-js/types` 3.4.11

## 0.6.0

### Minor Changes

- 09fd471: Bump React v0.109.0 with Rspeedy v0.9.7

### Patch Changes

- f1d4d6e: Fix TypeScript errors.

## 0.5.2

### Patch Changes

- ccc739c: feat: update grid demo for better web preview.

## 0.5.1

### Patch Changes

- 89ec087: feat: update `grid-template-columns`, `grid-template-rows` api demo

## 0.5.0

### Minor Changes

- 97de59b: Upgrade to Rspeedy v0.9.3.

## 0.4.0

### Minor Changes

- df7bb3d: Upgrade to Rspeedy v0.9.0.

## 0.3.3

### Patch Changes

- 850812d: Better Web example

## 0.3.2

### Patch Changes

- c9d7171: Remove `dist/relative.web.bundle`.

## 0.3.1

### Patch Changes

- 10b2c94: Disable relative layout for Web.

## 0.3.0

### Minor Changes

- b0f16b3: Bump to `@lynx-js/rspeedy` v0.8.2 with `@lynx-js/react` v0.105.0

## 0.2.5

### Patch Changes

- c0d3d0f: fix: fix direction example component name.

## 0.2.4

### Patch Changes

- 287bff2: feat: update layout demo.

## 0.2.3

### Patch Changes

- da4d16e: fix: fix the component name in align example.
- 2cea3c1: update layout demo

## 0.2.2

### Patch Changes

- 9579372: fix: fix the index of items in linear layout example

## 0.2.1

### Patch Changes

- b6f8bde: feat: Add grid, flex align examples, merge offset example and absolute

## 0.2.0

### Minor Changes

- 6739e06: Add `repository` to `package.json`.

## 0.1.1

### Patch Changes

- e451eb6: feat: update layout demo

## 0.1.0

### Minor Changes

- d2aabf6: feat: update @lynx-js/react from "^0.103.3" to "^0.104.1", @lynx-js/react-rsbuild-plugin and @lynx-js/rspeedy to "^0.8.1".

### Patch Changes

- d2aabf6: fix: change the grid container height from 100px to 200px for matching the web platform's behavior.

## 0.0.1

### Patch Changes

- 8aa4e2f: feat: add layout cases of sizing, positioning,direction

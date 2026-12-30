# @lynx-example/desktop

## 0.3.3

### Patch Changes

- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.

## 0.3.2

### Patch Changes

- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.

## 0.3.1

### Patch Changes

- 3864984: Pin asset filename content hash to 8 characters so prebuilt bundles reference the same asset URLs published on lynxjs.org.

## 0.3.0

### Minor Changes

- 74c7cb1: Use the binary template for web platform bundle

  Since https://github.com/lynx-family/lynx-website/pull/1235 upgraded the @lynx-js/web-core of the lynx website, now we are able to use the new binary template for web platform.

## 0.2.5

### Patch Changes

- 1553efd: Build with Rsbuild and `pluginLynx` instead of Rspeedy. The entry keeps its `main` name, so the artifact names are unchanged.
- 1553efd: Upgrade the Lynx dependencies to their latest releases.

## 0.2.4

### Patch Changes

- 39c8c27: Upgrade Lynx packages to the latest release and move the remaining canary pins onto the catalog.

## 0.2.3

### Patch Changes

- 8bbdca3: Upgrade shared Lynx and Rspeedy build dependencies.

## 0.2.2

### Patch Changes

- 4d01baa: Update Lynx Dependencies

## 0.2.1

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

## 0.2.0

### Minor Changes

- 505c163: Move the `cursor` and `mouse-cursor` demos into a new desktop example package,
  and align the `mouse-cursor` drag flow with W3C-style mouse events for
  consistent Lynx and web behavior. Remove the old `cursor` entry from `css-api`.

### Patch Changes

- 505c163: Make the desktop cursor demos scale with their container size so they still fit and behave correctly in small iframe embeds.

## 0.1.0

### Minor Changes

- b4b6782: Add a desktop example package that groups the `cursor` and `mouse-cursor`
  demos, and align the `mouse-cursor` drag flow with W3C-style mouse events for
  consistent Lynx and web behavior.

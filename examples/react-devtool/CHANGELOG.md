# @lynx-example/react-devtool

## 0.3.4

### Patch Changes

- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.
- Updated dependencies [3397e8f]
  - @lynx-example/lynx-ui-gallery@0.3.3

## 0.3.3

### Patch Changes

- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.
- Updated dependencies [8b8f5f0]
  - @lynx-example/lynx-ui-gallery@0.3.2

## 0.3.2

### Patch Changes

- 1899153: Upgrade `@lynx-js/preact-devtools` to `5.0.1-20261117053910-9766f38`.

## 0.3.1

### Patch Changes

- a9e01d0: Upgrade `@lynx-js/lynx-ui` to 3.142.0 so its React type peers accept both React 18 and React 19.
- Updated dependencies [a9e01d0]
  - @lynx-example/lynx-ui-gallery@0.3.1

## 0.3.0

### Minor Changes

- 74c7cb1: Use the binary template for web platform bundle

  Since https://github.com/lynx-family/lynx-website/pull/1235 upgraded the @lynx-js/web-core of the lynx website, now we are able to use the new binary template for web platform.

### Patch Changes

- Updated dependencies [74c7cb1]
  - @lynx-example/lynx-ui-gallery@0.3.0

## 0.2.6

### Patch Changes

- 1553efd: Build with Rsbuild and `pluginLynx` instead of Rspeedy. The entry keeps its `main` name, so the artifact names are unchanged.
- 1553efd: Upgrade the Lynx dependencies to their latest releases.
- Updated dependencies [1553efd]
- Updated dependencies [1553efd]
  - @lynx-example/lynx-ui-gallery@0.2.4

## 0.2.5

### Patch Changes

- 39c8c27: Upgrade Lynx packages to the latest release and move the remaining canary pins onto the catalog.
- Updated dependencies [39c8c27]
  - @lynx-example/lynx-ui-gallery@0.2.3

## 0.2.4

### Patch Changes

- 8bbdca3: Upgrade shared Lynx and Rspeedy build dependencies.
- Updated dependencies [8bbdca3]
  - @lynx-example/lynx-ui-gallery@0.2.2

## 0.2.3

### Patch Changes

- ce7caf0: Upgrade `@lynx-js/preact-devtools` to `5.0.1-20260716151326-abdb87c` which no longer gates setup behind `__DEV__`, fixing production builds with `REACT_DEVTOOL=true`.

## 0.2.2

### Patch Changes

- 4d01baa: Update Lynx Dependencies
- d0902fc: Use `REACT_DEVTOOL` to replace `REACT_DEV`
- Updated dependencies [4d01baa]
  - @lynx-example/lynx-ui-gallery@0.2.1

## 0.2.1

### Patch Changes

- 18c231f: Disable JavaScript mangle in the react-devtool example so component names remain readable in preact-devtools.

## 0.2.0

### Minor Changes

- 939d316: Add lynx-ui-gallery kitchen sink example covering all lynx-ui components, and react-devtool example with preact-devtools support via REACT_DEV env var.

### Patch Changes

- Updated dependencies [939d316]
  - @lynx-example/lynx-ui-gallery@0.2.0

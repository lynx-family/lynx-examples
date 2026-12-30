# @lynx-example/lynx-ui-gallery

## 0.3.3

### Patch Changes

- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.

## 0.3.2

### Patch Changes

- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.

## 0.3.1

### Patch Changes

- a9e01d0: Upgrade `@lynx-js/lynx-ui` to 3.142.0 so its React type peers accept both React 18 and React 19.
  Fix the gallery's existing FeedList load-more callback by using the supported `onScrollToLower` prop.

## 0.3.0

### Minor Changes

- 74c7cb1: Use the binary template for web platform bundle

  Since https://github.com/lynx-family/lynx-website/pull/1235 upgraded the @lynx-js/web-core of the lynx website, now we are able to use the new binary template for web platform.

## 0.2.4

### Patch Changes

- 1553efd: Build with Rsbuild and `pluginLynx` instead of Rspeedy. The entry keeps its `main` name, so the artifact names are unchanged.
- 1553efd: Upgrade the Lynx dependencies to their latest releases.

## 0.2.3

### Patch Changes

- 39c8c27: Upgrade Lynx packages to the latest release and move the remaining canary pins onto the catalog.

## 0.2.2

### Patch Changes

- 8bbdca3: Upgrade shared Lynx and Rspeedy build dependencies.

## 0.2.1

### Patch Changes

- 4d01baa: Update Lynx Dependencies

## 0.2.0

### Minor Changes

- 939d316: Add lynx-ui-gallery kitchen sink example covering all lynx-ui components, and react-devtool example with preact-devtools support via REACT_DEV env var.

# @lynx-example/markdown

## 0.2.4

### Patch Changes

- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.

## 0.2.3

### Patch Changes

- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.

## 0.2.2

### Patch Changes

- b7c845d: Keep the text selection handles visible outside the Markdown text bounds on iOS.

## 0.2.1

### Patch Changes

- bd1402f: Fix selection menu and paragraph-selection coordinates and make the selected-text
  example's actions explicit. Simplify text-truncation layouts and keep custom
  cursor views unflattened.

## 0.2.0

### Minor Changes

- 74c7cb1: Use the binary template for web platform bundle

  Since https://github.com/lynx-family/lynx-website/pull/1235 upgraded the @lynx-js/web-core of the lynx website, now we are able to use the new binary template for web platform.

## 0.1.4

### Patch Changes

- 1553efd: Build with Rsbuild and `pluginLynx` instead of Rspeedy. The entry keeps its `main` name, so the artifact names are unchanged.
- 1553efd: Upgrade the Lynx dependencies to their latest releases.

## 0.1.3

### Patch Changes

- 39c8c27: Upgrade Lynx packages to the latest release and move the remaining canary pins onto the catalog.

## 0.1.2

### Patch Changes

- 8bbdca3: Upgrade shared Lynx and Rspeedy build dependencies.

## 0.1.1

### Patch Changes

- 4d01baa: Update Lynx Dependencies

## 0.1.0

### Minor Changes

- 2d33ddc: Add Markdown element examples with a separate entry for each runnable snippet covering styles, inline views, images, text marks, truncation, typewriter animation, and text selection.

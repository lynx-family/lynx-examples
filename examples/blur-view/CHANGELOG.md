# @lynx-example/blur-view

## 0.2.2

### Patch Changes

- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.

## 0.2.1

### Patch Changes

- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.

## 0.2.0

### Minor Changes

- 74c7cb1: Use the binary template for web platform bundle

  Since https://github.com/lynx-family/lynx-website/pull/1235 upgraded the @lynx-js/web-core of the lynx website, now we are able to use the new binary template for web platform.

### Patch Changes

- 75294a9: Inline the background image and refresh the blur-view example layouts.
- 2129c20: Refine the blur-view captions and prevent layout overlap on small screens.

## 0.1.5

### Patch Changes

- 1553efd: Build with Rsbuild and `pluginLynx` instead of Rspeedy. The entry keeps its `main` name, so the artifact names are unchanged.
- 1553efd: Upgrade the Lynx dependencies to their latest releases.

## 0.1.4

### Patch Changes

- 39c8c27: Upgrade Lynx packages to the latest release and move the remaining canary pins onto the catalog.

## 0.1.3

### Patch Changes

- 8bbdca3: Upgrade shared Lynx and Rspeedy build dependencies.

## 0.1.2

### Patch Changes

- 4d01baa: Update Lynx Dependencies

## 0.1.1

### Patch Changes

- 4d16625: Update the blur-view example for `@lynx-js/types` 4.0.0 compatibility.

## 0.1.0

### Minor Changes

- d98ea1c: Add blur-view examples for backdrop blur and liquid glass.

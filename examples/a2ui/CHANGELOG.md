# @lynx-example/a2ui

## 0.3.2

### Patch Changes

- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.

## 0.3.1

### Patch Changes

- 8b8f5f0: Fix the Gallery preview's main-thread first render by passing a null message store until background initialization completes. Give each Trip day its own template component IDs so rendering one day cannot overwrite the other day's data context.
- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.

## 0.3.0

### Minor Changes

- de3845b: Migrate the weather, gallery, and actions examples to A2UI 1.0 with GenUI 0.8.1. Update message envelopes, data bindings, Catalog generation, and Renderer event forwarding, and reset Gallery sessions with a new message store when switching datasets.

## 0.2.1

### Patch Changes

- a9e01d0: Upgrade `@lynx-js/lynx-ui` to 3.142.0 so its React type peers accept both React 18 and React 19.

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

- 662d702: Add a2ui examples.

## 0.0.5

### Patch Changes

- 10a7f2a: Use genui-cli to generate catalog.

## 0.0.4

### Patch Changes

- 57a7acf: refine A2UI preview layout and use image assets for weather icons

## 0.0.3

### Patch Changes

- ead21f1: fix: keep JSON for web output

## 0.0.2

### Patch Changes

- 49557b6: fix: lost displayName of catalog

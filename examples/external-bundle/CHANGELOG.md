# @lynx-example/external-bundle

## 0.1.2

### Patch Changes

- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.

## 0.1.1

### Patch Changes

- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.

## 0.1.0

### Minor Changes

- 74c7cb1: Use the binary template for web platform bundle

  Since https://github.com/lynx-family/lynx-website/pull/1235 upgraded the @lynx-js/web-core of the lynx website, now we are able to use the new binary template for web platform.

## 0.0.10

### Patch Changes

- 1553efd: Build with Rsbuild and `pluginLynx` instead of Rspeedy. The entry keeps its `main` name, so the artifact names are unchanged.
- 1553efd: Upgrade the Lynx dependencies to their latest releases.

## 0.0.9

### Patch Changes

- 39c8c27: Upgrade Lynx packages to the latest release and move the remaining canary pins onto the catalog.

## 0.0.8

### Patch Changes

- 8bbdca3: Upgrade shared Lynx and Rspeedy build dependencies.

## 0.0.7

### Patch Changes

- d14c49f: Add a background-only utils external bundle, build the plain JavaScript lodash bundle without depending on `pluginReactLynx`, and document the supported external bundle scenarios.

## 0.0.6

### Patch Changes

- 4d01baa: Update Lynx Dependencies

## 0.0.5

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

- afd164a: Fix a race condition in `pnpm build:bundle` where `comp` and `lodash-es` rslib builds run in parallel and both clean the shared `dist-external-bundle/` output dir at startup.

  When the slower bundle's startup clean lands after the faster bundle has already written its template, the faster bundle's file gets deleted, and the subsequent rspeedy build fails with `external-bundle-rsbuild-plugin could not find local bundle .../dist-external-bundle/comp.template.js`.

  The fix:

  - Set `cleanDistPath: false` on both `comp.rslib.config.js` and `lodash.rslib.config.js` so neither parallel build can wipe the shared dir.
  - Clean `dist-external-bundle/` once before the parallel builds in the `build:bundle` script, so stale outputs from previous runs are still cleared.

- f45a2d1: Include `*.rslib.config.js` files in the published package so the bundle build configs (`comp.rslib.config.js`, `lodash.rslib.config.js`) are available to consumers.
- a07db67: Add `tsconfig.json`.

## 0.0.4

### Patch Changes

- b3affe3: Add css rule to dummy class to avoid being shaken away by css minimizer.

## 0.0.3

### Patch Changes

- 0e5fe5c: Add a consumer CSS entry for the external bundle example so Lynx loads the CSS engine before applying styles from external bundles.

## 0.0.2

### Patch Changes

- 4bfba51: Update the external bundle example to use the simplified externals setup on top of the latest stable external bundle dependencies.

## 0.0.1

### Patch Changes

- 26f1e98: Init example.

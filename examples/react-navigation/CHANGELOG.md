# @lynx-example/react-navigation

## 0.1.2

### Patch Changes

- 3397e8f: Fix standalone package files, TypeScript configurations, and missing build dependencies so every published example can be unpacked, installed, type-checked, and built outside the monorepo.
- 8dc62a5: Update `@react-navigation/lynx` to 0.4.8 and remove the example's direct dependencies on `@react-navigation/core` and `@react-navigation/routers`. The Lynx adapter now pins a compatible version of core for standalone installs.

## 0.1.1

### Patch Changes

- 8b8f5f0: Upgrade the shared ReactLynx runtime and React UMD bundle to 0.129.4, the React build plugin to 0.22.4, and the Lynx build plugin to 0.2.0.

  Manage A2UI and OpenUI's genui dependency through the workspace catalog at 0.8.1, and align A2UI's config plugin and Rsbuild core with the shared versions.

## 0.1.0

### Minor Changes

- 95f83a7: Add an example that builds a stack navigator with React Navigation 8.

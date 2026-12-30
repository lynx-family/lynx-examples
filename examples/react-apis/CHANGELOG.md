# @lynx-example/react-apis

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

## 0.1.8

### Patch Changes

- 1553efd: Build with Rsbuild and `pluginLynx` instead of Rspeedy. The entry keeps its `main` name, so the artifact names are unchanged.
- 1553efd: Upgrade the Lynx dependencies to their latest releases.

## 0.1.7

### Patch Changes

- 7949ad2: Balance the thread macros phase controls at narrow preview widths.

## 0.1.6

### Patch Changes

- 17a9093: Align thread macros example with the ReactLynx first-frame deep dive blog post.
- bf23e42: Keep the blog's thread macros component unchanged while adding an interactive phase preview around it.

## 0.1.5

### Patch Changes

- 18be8e8: Make the thread macros example text self-contained and allow switching between simulated main- and background-thread render results.

## 0.1.4

### Patch Changes

- faf0125: Add an interactive example demonstrating the `__MAIN_THREAD__` built-in macro.
- 39c8c27: Upgrade Lynx packages to the latest release and move the remaining canary pins onto the catalog.

## 0.1.3

### Patch Changes

- 8bbdca3: Upgrade shared Lynx and Rspeedy build dependencies.

## 0.1.2

### Patch Changes

- 1a5dc71: Add an interactive cloneElement example that adds a highlight class to native view elements.
- 4d01baa: Update Lynx Dependencies

## 0.1.1

### Patch Changes

- 9cb5e40: Add an interactive createElement example that toggles a custom greeting component without JSX.

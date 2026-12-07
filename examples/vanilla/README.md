# Vanilla Element PAPI

This example uses Element PAPI without ReactLynx or JSX. It includes a standalone
[Lynx XML counter](./lynxml/counter.lynxml) that Lynx Explorer can load directly,
and five TypeScript examples built with Rsbuild.

## Run the Lynx XML Counter Without Building

[`lynxml/counter.lynxml`](./lynxml/counter.lynxml) contains its CSS and plain
JavaScript in one file. It has no imports, external assets, or npm runtime
dependencies. Tap **Tap to Count** to increment the counter and **Reset** to
return to zero.

The document targets `engine-version="4.2"` and requires Lynx Explorer with
Lynx XML loading support.

Start a static server from the repository root:

```bash
cd examples/vanilla/lynxml
npx --yes http-server . -c-1
```

Open the served `counter.lynxml` resource in Lynx Explorer. Edit the file and
reload the page to see changes. No build step is needed.

The main-thread script creates the Element PAPI tree on `__RenderPage`, updates
the raw text node and calls `__FlushElementTree()` after each tap, and removes
listeners on the native `__DestroyLifetime` event.

## TypeScript Bundle Examples

Rsbuild and `pluginLynx` compile five entries for both threads. Each `index.ts`
uses the `__MAIN_THREAD__` and `__BACKGROUND__` compile-time macros to start only
the appropriate page logic.

- `counter`: a main-thread counter.
- `event-card`: an event card with reminders and schedule interactions.
- `product-card`: a product card with save and cart interactions.
- `todolist`: a dual-thread todo list. The main thread renders the Element PAPI tree; the background thread owns todo state and raw tap event handlers.
- `weather-card`: a main-thread weather card with refreshable local conditions.

### Getting Started

Use Node.js 22 or 24 and install dependencies from the repository root:

```bash
pnpm install
pnpm --filter @lynx-example/vanilla run dev
```

Scan the QR code in the terminal with LynxExplorer. Reload the page after the development server rebuilds it.

To build all entries:

```bash
pnpm --filter @lynx-example/vanilla run build
```

This produces `dist/counter.bundle`, `dist/event-card.bundle`, `dist/product-card.bundle`, `dist/todolist.bundle`, and `dist/weather-card.bundle`.

`@lynx-js/lynx-runtime/mts` manages main-thread lifecycle, messages, and page flushing. `@lynx-js/lynx-runtime/bts` binds background state, host updates, raw event handling, and performance pipelines to the current page. `src/common/main-thread/element.ts` holds only shared Element PAPI creation helpers. The todo-specific state and performance panel live in `src/todolist`.

`pluginLynx` uses the encoder's default engine target (`3.2`), while `pluginLynxConfig` enables `enableEventHandleRefactor`. Event listeners require Lynx SDK 3.5 or later. The runtime supports background destruction on SDK 2.14+ and main-thread destruction on SDK 3.4+. Each thread emits a self-contained script, and the runtime package is included in SWC compilation so its JavaScript is downleveled for Lynx.

The todo card registers a background `PerformanceObserver`. Tap `Perf` to see the initial `loadBundle` FCP and each user-triggered update pipeline. Full entries are logged on the background thread; pipeline options travel with todo patches to `flushElementTree` on the main thread.

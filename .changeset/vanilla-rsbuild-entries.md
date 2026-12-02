---
"@lynx-example/vanilla": patch
---

Build the Element PAPI examples with Rsbuild and pluginLynx directly.
Replace automatic source discovery with explicit thread entries while
preserving page styles, event listeners, and the todo list's background logic.
Use @lynx-js/lynx-runtime for lifecycle, messages, page flushing, and
performance pipelines, with todo data and timers scoped to the bound page.

import { bindPage } from "@lynx-js/lynx-runtime/bts";
import type { LoadBundleEntry, PerformanceEntry, PipelineEntry } from "@lynx-js/types/background";

import { normalizeData } from "./data.js";
import { performanceUpdatedEventName, todoDataUpdatedEventName } from "./events.js";
import type { PerformancePatch, RenderData, TodoDataPatch } from "./types.js";

function formatMilliseconds(value: unknown): string {
  return typeof value === "number" && Number.isFinite(value)
    ? `${value.toFixed(2)} ms`
    : "n/a";
}

export function setUpBackgroundThread(): void {
  const page = bindPage();
  let data = normalizeData(page.getInitData<RenderData>());
  let reloadTimeout: ReturnType<typeof setTimeout> | undefined;
  let nextTimingFlag = 0;
  const pendingUpdates = new Set<string>();

  const observer = lynx.performance?.createObserver?.((entry: PerformanceEntry) => {
    if (page.isDestroyed()) return;
    console.info(`[performance] ${entry.entryType}.${entry.name}: ${JSON.stringify(entry)}`);
    if (entry.entryType !== "pipeline") return;

    let patch: PerformancePatch;
    if (entry.name === "loadBundle") {
      patch = {
        kind: "initialRender",
        summary: `Initial render: Lynx FCP ${formatMilliseconds((entry as LoadBundleEntry).lynxFcp.duration)}`,
      };
    } else {
      const update = entry as PipelineEntry;
      if (!pendingUpdates.delete(update.identifier)) return;
      const { pipelineStart: start, pipelineEnd: end } = update;
      const duration = typeof start === "number" && typeof end === "number" && end >= start
        ? end - start
        : undefined;
      patch = {
        kind: "update",
        summary: `Update: Pipeline ${formatMilliseconds(duration)}`,
      };
    }
    page.sendMessage<PerformancePatch>(performanceUpdatedEventName, patch);
  });
  observer?.observe(["pipeline"]);

  function updateData(patch: RenderData): void {
    if (Object.entries(patch).every(([key, value]) => data[key as keyof RenderData] === value)) return;
    data = { ...data, ...patch };
    const timingFlag = `vanilla_update_${nextTimingFlag += 1}`;
    const pipelineOptions = page.createPipeline({
      needTimestamps: true,
      pipelineOrigin: "updateTriggeredByBts",
      dsl: "vanilla",
      stage: "update",
      timingFlag,
    });
    if (pipelineOptions) pendingUpdates.add(timingFlag);
    page.sendMessage<TodoDataPatch>(todoDataUpdatedEventName, {
      data: patch,
      pipelineOptions,
    });
  }

  page.onUpdateData<RenderData>((patch, options) => {
    data = normalizeData(patch, options.resetPageData ? undefined : data);
  });
  page.onReload(() => {
    data = normalizeData(page.getInitData<RenderData>());
  });

  function addTodo(): void {
    const nextId = String(Math.max(0, ...data.todos.map((todo) => Number(todo.id))) + 1);
    updateData({
      todos: [
        ...data.todos,
        { id: nextId, title: `New task ${nextId}`, completed: false },
      ],
    });
  }

  function reloadTodos(): void {
    if (reloadTimeout !== undefined) clearTimeout(reloadTimeout);
    updateData({ loading: true });
    reloadTimeout = setTimeout(() => {
      reloadTimeout = undefined;
      if (!page.isDestroyed()) updateData({ loading: false });
    }, 600);
  }

  page.setEventHandler((handlerName) => {
    if (handlerName === "reloadTodos") {
      reloadTodos();
    } else if (handlerName === "addTodo") {
      addTodo();
    } else if (handlerName === "clearCompleted") {
      updateData({ todos: data.todos.filter((todo) => !todo.completed) });
    } else if (handlerName.startsWith("filter:")) {
      const filter = handlerName.slice("filter:".length);
      if (filter === "all" || filter === "active" || filter === "completed") {
        updateData({ filter });
      }
    } else if (handlerName.startsWith("toggle:")) {
      const id = handlerName.slice("toggle:".length);
      updateData({
        todos: data.todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo),
      });
    }
  });

  page.onDestroy(() => {
    if (reloadTimeout !== undefined) clearTimeout(reloadTimeout);
    reloadTimeout = undefined;
    observer?.disconnect();
    pendingUpdates.clear();
  });
}

import "./style.css";

import type { MTSUpdateOptions } from "@lynx-js/lynx-runtime";
import { flushElementTree, onMessage, onReload, onRenderPage, onUpdateData } from "@lynx-js/lynx-runtime/mts";
import type { ElementRef } from "@lynx-js/type-element-api";

import { createPage, createText, createView, replaceChildren } from "../common/main-thread/element.js";
import { normalizeData } from "./data.js";
import { performanceUpdatedEventName, todoDataUpdatedEventName } from "./events.js";
import { type PerformancePanel, renderPerformancePanel } from "./performance-panel.js";
import type { Filter, PerformancePatch, RenderData, Todo, TodoDataPatch } from "./types.js";

export function setUpMainThread(): void {
  const { page, pageId } = createPage("page");

  let summarySlot: ElementRef | undefined;
  let filtersSlot: ElementRef | undefined;
  let repeatSlot: ElementRef | undefined;
  let performancePanel: PerformancePanel | undefined;
  let currentData: Required<RenderData> | undefined;
  const performanceSummaries: Partial<Record<PerformancePatch["kind"], string>> = {};

  function createButton(
    className: string,
    label: string,
    handlerName: string,
  ): ElementRef {
    const button = createView(pageId, className);
    __AddEvent(button, "bindEvent", "tap", handlerName);
    __AppendElement(button, createText(pageId, "button-label", label).text);
    return button;
  }

  function visibleTodos(data: Required<RenderData>): Todo[] {
    if (data.filter === "active") {
      return data.todos.filter((todo) => !todo.completed);
    }
    if (data.filter === "completed") {
      return data.todos.filter((todo) => todo.completed);
    }
    return data.todos;
  }

  function renderSummary(data: Required<RenderData>): void {
    if (!summarySlot) return;
    const total = data.todos.length;
    const completed = data.todos.filter((t) => t.completed).length;
    const active = total - completed;
    const summary = createView(
      pageId,
      data.loading ? "summary summary-loading" : "summary",
    );
    __AppendElement(
      summary,
      createText(
        pageId,
        "summary-title",
        data.loading
          ? "Refreshing todos..."
          : `${active} active, ${completed} done`,
      ).text,
    );
    __AppendElement(
      summary,
      createText(pageId, "summary-meta", `${total} total tasks`).text,
    );
    replaceChildren(summarySlot, [summary]);
  }

  function renderFilters(data: Required<RenderData>): void {
    if (!filtersSlot) return;
    const filters = createView(pageId, "filters");
    const options: Array<{ label: string; value: Filter }> = [
      { label: "All", value: "all" },
      { label: "Active", value: "active" },
      { label: "Done", value: "completed" },
    ];
    for (const option of options) {
      __AppendElement(
        filters,
        createButton(
          data.filter === option.value ? "filter filter-selected" : "filter",
          option.label,
          `filter:${option.value}`,
        ),
      );
    }
    replaceChildren(filtersSlot, [filters]);
  }

  function createTodoRow(todo: Todo): ElementRef {
    const row = createView(
      pageId,
      todo.completed ? "todo todo-completed" : "todo",
    );
    __AddEvent(row, "bindEvent", "tap", `toggle:${todo.id}`);
    __AppendElement(row, createText(pageId, "todo-title", todo.title).text);
    __AppendElement(
      row,
      createText(
        pageId,
        "todo-meta",
        todo.completed ? "Completed" : "Tap to complete",
      ).text,
    );
    return row;
  }

  function renderTodos(data: Required<RenderData>): void {
    if (!repeatSlot) return;
    if (data.loading) {
      replaceChildren(repeatSlot, [
        createText(pageId, "repeat-message", "Loading tasks...").text,
      ]);
      return;
    }
    const todos = visibleTodos(data);
    replaceChildren(
      repeatSlot,
      todos.length > 0
        ? todos.map(createTodoRow)
        : [createText(pageId, "empty-title", "No tasks yet").text],
    );
  }

  function renderData(data: Required<RenderData>, patch?: RenderData): void {
    if (!patch) {
      renderSummary(data);
      renderFilters(data);
      renderTodos(data);
      return;
    }
    if (patch.loading !== undefined || patch.todos !== undefined) {
      renderSummary(data);
    }
    if (patch.filter !== undefined) {
      renderFilters(data);
    }
    if (
      patch.loading !== undefined
      || patch.filter !== undefined
      || patch.todos !== undefined
    ) {
      renderTodos(data);
    }
  }

  function renderPage(data: Readonly<RenderData>): void {
    currentData = normalizeData(data);
    __AppendElement(page, createText(pageId, "title", "Todo List").text);

    const actions = createView(pageId, "actions");
    __AppendElement(
      actions,
      createButton(
        "button button-primary",
        "Reload",
        "reloadTodos",
      ),
    );
    __AppendElement(
      actions,
      createButton("button", "Add", "addTodo"),
    );
    __AppendElement(
      actions,
      createButton(
        "button button-danger",
        "Clear Done",
        "clearCompleted",
      ),
    );
    __AppendElement(page, actions);

    summarySlot = createView(pageId, "summary-slot");
    filtersSlot = createView(pageId, "filters-slot");
    repeatSlot = createView(pageId, "todo-repeat");
    __AppendElement(page, summarySlot);
    __AppendElement(page, filtersSlot);
    __AppendElement(page, repeatSlot);
    performancePanel = renderPerformancePanel(
      page,
      pageId,
      performanceSummaries,
    );

    renderData(currentData);
  }

  function updatePage(patch: RenderData): void {
    if (!currentData) return;
    currentData = {
      ...currentData,
      ...patch,
    };
    renderData(currentData, patch);
  }

  function onPerformanceUpdated(
    patch: Partial<PerformancePatch> | undefined,
  ): void {
    if (
      typeof patch?.summary !== "string"
      || (patch.kind !== "initialRender" && patch.kind !== "update")
    ) return;
    performanceSummaries[patch.kind] = patch.summary;
    performancePanel?.update(patch as PerformancePatch);
  }

  onMessage<Partial<PerformancePatch> | undefined>(
    performanceUpdatedEventName,
    onPerformanceUpdated,
  );
  onMessage<TodoDataPatch | undefined>(todoDataUpdatedEventName, (patch) => {
    if (!patch?.data || typeof patch.data !== "object") return;
    updatePage(patch.data);
    flushElementTree({ pipelineOptions: patch.pipelineOptions });
  });

  const updateFromHost = (
    patch: Readonly<RenderData>,
    options: Readonly<MTSUpdateOptions>,
  ): void => {
    currentData = normalizeData(
      patch,
      options.resetPageData || options.reloadTemplate ? undefined : currentData,
    );
    renderData(currentData);
    flushElementTree(options);
  };
  onRenderPage<RenderData>(renderPage);
  onUpdateData<RenderData>(updateFromHost);
  onReload<RenderData>(updateFromHost);
}

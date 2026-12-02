import type { RenderData, Todo } from "./types.js";

const defaultTodos: Todo[] = [
  { id: "1", title: "Create the vanilla project", completed: true },
  { id: "2", title: "Render todos with Element PAPI", completed: false },
  { id: "3", title: "Handle tap events in background.ts", completed: false },
];

export function normalizeData(
  patch: Readonly<RenderData>,
  previous?: Readonly<Required<RenderData>>,
): Required<RenderData> {
  return {
    loading: typeof patch.loading === "boolean"
      ? patch.loading
      : previous?.loading ?? false,
    filter: patch.filter === "all" || patch.filter === "active" || patch.filter === "completed"
      ? patch.filter
      : previous?.filter ?? "all",
    todos: Array.isArray(patch.todos)
      ? patch.todos
      : previous?.todos ?? defaultTodos,
  };
}

import { afterEach, describe, expect, it, rs } from "@rstest/core";

import type { TodoDataPatch } from "../src/todolist/types.js";

afterEach(() => {
  rs.restoreAllMocks();
  rs.useRealTimers();
});

describe("todolist runtime", () => {
  it("routes raw events and updates only the tapped todo", async () => {
    lynxTestingEnv.switchToBackgroundThread();
    const { setUpBackgroundThread } = await import("../src/todolist/background.js");
    setUpBackgroundThread();
    const app = lynxCoreInject.tt as {
      publishEvent(handlerName: string, data?: unknown): void;
      updateCardData(data: unknown, options?: unknown): void;
    };
    app.updateCardData({
      todos: [
        { id: "1", title: "Create the vanilla project", completed: true },
        { id: "2", title: "Render todos with Element PAPI", completed: false },
      ],
    }, { type: 1 });

    const updates: TodoDataPatch[] = [];
    lynxTestingEnv.switchToMainThread();
    const { onMessage } = await import("@lynx-js/lynx-runtime/mts");
    onMessage<TodoDataPatch>("TodoDataUpdated", (patch) => {
      updates.push(patch);
    });
    lynxTestingEnv.switchToBackgroundThread();
    app.publishEvent("addTodo");
    app.publishEvent("toggle:3");

    expect(updates).toHaveLength(2);
    expect(updates[0]!.data.todos![2]).toMatchObject({
      id: "3",
      completed: false,
    });
    expect(updates[1]!.data.todos).toEqual([
      { id: "1", title: "Create the vanilla project", completed: true },
      { id: "2", title: "Render todos with Element PAPI", completed: false },
      { id: "3", title: "New task 3", completed: true },
    ]);
  });

  it("stops refresh work when the page is destroyed", async () => {
    lynxTestingEnv.switchToMainThread();
    const { onMessage } = await import("@lynx-js/lynx-runtime/mts");
    const updates: TodoDataPatch[] = [];
    onMessage<TodoDataPatch>("TodoDataUpdated", (patch) => updates.push(patch));

    lynxTestingEnv.switchToBackgroundThread();
    const { bindPage } = await import("@lynx-js/lynx-runtime/bts");
    const { setUpBackgroundThread } = await import("../src/todolist/background.js");
    setUpBackgroundThread();
    rs.useFakeTimers();

    const app = lynxCoreInject.tt as {
      callDestroyLifetimeFun(): void;
      publishEvent(handlerName: string, data?: unknown): void;
    };
    app.publishEvent("reloadTodos");
    const page = bindPage();
    expect(updates).toHaveLength(1);
    expect(updates[0]!.data.loading).toBe(true);
    app.callDestroyLifetimeFun();
    expect(page.isDestroyed()).toBe(true);
    expect(() => rs.runAllTimers()).not.toThrow();
    app.publishEvent("addTodo");
    expect(updates).toHaveLength(1);
  });
});

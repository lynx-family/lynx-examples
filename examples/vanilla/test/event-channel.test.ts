import { describe, expect, it } from "@rstest/core";

describe("Element PAPI background events", () => {
  it("routes a todo button tap through the bound runtime handler", async () => {
    lynxTestingEnv.switchToBackgroundThread();
    const { setUpBackgroundThread } = await import("../src/todolist/background.js");
    setUpBackgroundThread();
    lynxCoreInject.tt.updateCardData({ todos: [] }, { type: 1 });

    lynxTestingEnv.switchToMainThread();
    const { setUpMainThread } = await import("../src/todolist/main-thread.js");
    setUpMainThread();
    (globalThis as unknown as {
      renderPage(data: unknown): void;
    }).renderPage({ todos: [] });
    const document = lynxEnv.window.document;
    const addButton = document.querySelectorAll(".actions .button")[1]!;

    lynxTestingEnv.switchToBackgroundThread();
    addButton.dispatchEvent(new lynxEnv.window.Event("bindEvent:tap"));
    expect(document.querySelectorAll(".todo")).toHaveLength(1);
    expect(document.querySelector(".todo-title")?.textContent).toBe("New task 1");
  });
});

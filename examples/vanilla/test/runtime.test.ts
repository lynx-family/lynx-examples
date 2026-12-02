import { afterEach, describe, expect, it, rs } from "@rstest/core";

afterEach(() => {
  rs.restoreAllMocks();
});

describe("main-thread runtime lifecycle", () => {
  it("removes collapsed performance content and restores the latest summary on reopen", async () => {
    lynxTestingEnv.switchToMainThread();
    const { renderPerformancePanel } = await import("../src/todolist/performance-panel.js");
    const page = __CreatePage("0", 0);
    const panel = renderPerformancePanel(page, __GetElementUniqueID(page), {});
    const document = lynxEnv.window.document;
    const button = document.querySelector(".performance-fab") as unknown as {
      __vanillaListeners: Record<string, Set<() => void>>;
    };
    const toggle = (): void => {
      for (const handler of button.__vanillaListeners.tap) handler();
    };

    expect(document.querySelector(".performance-panel")).toBeNull();
    toggle();
    expect(document.querySelector(".performance-panel")?.textContent)
      .toContain("Performance API");
    toggle();
    panel.update({ kind: "update", summary: "Update: Pipeline 42 ms" });
    expect(document.querySelector(".performance-panel")).toBeNull();
    expect(document.body.textContent).not.toContain("Performance API");
    expect(document.body.textContent).not.toContain("Update: Pipeline 42 ms");
    toggle();
    expect(document.querySelector(".performance-panel")?.textContent)
      .toContain("Update: Pipeline 42 ms");
  });

  it("preserves flush context and ignores host updates after destruction", async () => {
    lynxTestingEnv.switchToMainThread();
    const { setUpMainThread } = await import("../src/todolist/main-thread.js");
    setUpMainThread();
    const flush = rs.spyOn(globalThis, "__FlushElementTree").mockImplementation(() => {});
    const host = globalThis as unknown as {
      renderPage(data: unknown): void;
      updatePage(data: unknown, options: unknown): void;
    };
    host.renderPage({ todos: [] });
    expect(flush).not.toHaveBeenCalled();

    const context = {
      nativeUpdateDataOrder: 7,
      pipelineOptions: { pipelineID: "host-update" },
    };
    host.updatePage({ loading: true }, context);
    expect(lynxEnv.window.document.querySelector(".repeat-message")?.textContent)
      .toBe("Loading tasks...");
    expect(flush).toHaveBeenCalledWith(undefined, context);

    lynx.getNative().dispatchEvent({
      type: "__DestroyLifetime",
      data: undefined,
    });
    host.updatePage({ loading: false }, context);
    expect(flush).toHaveBeenCalledTimes(1);
    expect(lynxEnv.window.document.querySelector(".repeat-message")?.textContent)
      .toBe("Loading tasks...");
  });
});

import { flushElementTree, onDestroy } from "@lynx-js/lynx-runtime/mts";
import type { ElementRef, RawTextElementRef, ViewElementRef } from "@lynx-js/type-element-api";

import { createText, createView } from "../common/main-thread/element.js";
import type { PerformancePatch } from "./types.js";

type PerformanceSummaries = Partial<Record<PerformancePatch["kind"], string>>;

export type PerformancePanel = {
  update: (patch: PerformancePatch) => void;
};

export function renderPerformancePanel(
  page: ElementRef,
  pageId: number,
  summaries: PerformanceSummaries,
): PerformancePanel {
  const performanceButton = createView(pageId, "performance-fab");
  __AppendElement(
    performanceButton,
    createText(pageId, "performance-fab-label", "Perf").text,
  );
  __AppendElement(page, performanceButton);

  let isExpanded = false;
  let performancePanel: ViewElementRef | undefined;
  let initialRenderText: RawTextElementRef | undefined;
  let updateText: RawTextElementRef | undefined;
  const openPanel = (): void => {
    performancePanel = createView(pageId, "performance-panel");
    __AppendElement(
      performancePanel,
      createText(pageId, "performance-title", "Performance API").text,
    );
    const initialRender = createText(
      pageId,
      "performance-row",
      summaries.initialRender ?? "Initial render: waiting for loadBundle...",
    );
    initialRenderText = initialRender.raw;
    __AppendElement(performancePanel, initialRender.text);
    const update = createText(
      pageId,
      "performance-row",
      summaries.update ?? "Update: interact with the page to measure the pipeline",
    );
    updateText = update.raw;
    __AppendElement(performancePanel, update.text);
    __AppendElement(
      performancePanel,
      createText(
        pageId,
        "performance-hint",
        "Full entries are logged on the background thread.",
      ).text,
    );
    __AppendElement(page, performancePanel);
  };
  const closePanel = (): void => {
    if (performancePanel) {
      __RemoveElement(page, performancePanel);
    }
    performancePanel = undefined;
    initialRenderText = undefined;
    updateText = undefined;
  };
  const onToggle = (): void => {
    isExpanded = !isExpanded;
    if (isExpanded) openPanel();
    else closePanel();
    flushElementTree();
  };
  __AddEventListener(performanceButton, "tap", onToggle, {});
  onDestroy(() => {
    __RemoveEventListener(performanceButton, "tap", onToggle, {});
    closePanel();
  });

  return {
    update(patch) {
      summaries[patch.kind] = patch.summary;
      const target = patch.kind === "initialRender"
        ? initialRenderText
        : updateText;
      if (!target) return;
      __SetAttribute(target, "text", patch.summary);
      flushElementTree();
    },
  };
}

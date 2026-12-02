import type { PipelineOptions } from "@lynx-js/lynx-runtime";

export type Filter = "all" | "active" | "completed";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export interface RenderData {
  loading?: boolean;
  filter?: Filter;
  todos?: Todo[];
}

export interface TodoDataPatch {
  data: RenderData;
  pipelineOptions?: PipelineOptions;
}

export interface PerformancePatch {
  kind: "initialRender" | "update";
  summary: string;
}

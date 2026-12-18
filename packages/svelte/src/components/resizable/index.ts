import {
  createSplitterRegistry as createRegistry,
  useSplitter,
  useSplitterContext,
} from "@ark-ui/svelte";
import type {
  SplitterExpandCollapseDetails,
  SplitterPanelData,
  SplitterResizeDetails,
  SplitterResizeEndDetails,
  UseSplitterProps,
  UseSplitterReturn,
} from "@ark-ui/svelte";
import Context from "./resizable-context.svelte";
import EdgeHandle from "./resizable-edge-handle.svelte";
import Panel from "./resizable-panel.svelte";
import ResizeTrigger from "./resizable-resize-trigger.svelte";
import ResizeTriggerHandle from "./resizable-resize-trigger-handle.svelte";
import ResizeTriggerIndicator from "./resizable-resize-trigger-indicator.svelte";
import Root from "./resizable-root.svelte";
import RootProvider from "./resizable-root-provider.svelte";

export type ExpandCollapseDetails = SplitterExpandCollapseDetails;
export type PanelData = SplitterPanelData;
export type ResizeDetails = SplitterResizeDetails;
export type ResizeEndDetails = SplitterResizeEndDetails;
export type { UseSplitterProps, UseSplitterReturn };

export { createRegistry, useSplitter, useSplitterContext };

export const Resizable = Object.assign(Root, {
  Context,
  EdgeHandle,
  Panel,
  ResizeTrigger,
  ResizeTriggerHandle,
  ResizeTriggerIndicator,
  Root,
  RootProvider,
});

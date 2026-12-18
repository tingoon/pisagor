import Panel from "./floating-panel.svelte";
import PanelBody from "./floating-panel-body.svelte";
import PanelCloseTrigger from "./floating-panel-close-trigger.svelte";
import PanelContent from "./floating-panel-content.svelte";
import PanelControl from "./floating-panel-control.svelte";
import PanelDragTrigger from "./floating-panel-drag-trigger.svelte";
import PanelFooter from "./floating-panel-footer.svelte";
import PanelHeader from "./floating-panel-header.svelte";
import PanelPositioner from "./floating-panel-positioner.svelte";
import PanelResizeTrigger from "./floating-panel-resize-trigger.svelte";
import PanelRoot from "./floating-panel-root.svelte";
import PanelStageTrigger from "./floating-panel-stage-trigger.svelte";
import PanelTitle from "./floating-panel-title.svelte";
import PanelTrigger from "./floating-panel-trigger.svelte";
export type {
  FloatingPanelBodyProps,
  FloatingPanelCloseTriggerProps,
  FloatingPanelContentProps,
  FloatingPanelControlProps,
  FloatingPanelDragTriggerProps,
  FloatingPanelHeaderProps,
  FloatingPanelPositionerProps,
  FloatingPanelResizeTriggerProps,
  FloatingPanelStageTriggerProps,
  FloatingPanelTitleProps,
  FloatingPanelTriggerProps,
} from "@ark-ui/svelte";

export const FloatingPanel = Object.assign(FloatingPanelShorthand, {
  Body: PanelBody,
  CloseTrigger: PanelCloseTrigger,
  Content: PanelContent,
  Control: PanelControl,
  DragTrigger: PanelDragTrigger,
  Footer: PanelFooter,
  Header: PanelHeader,
  Positioner: PanelPositioner,
  ResizeTrigger: PanelResizeTrigger,
  Root: PanelRoot,
  StageTrigger: PanelStageTrigger,
  Title: PanelTitle,
  Trigger: PanelCloseTrigger,
});

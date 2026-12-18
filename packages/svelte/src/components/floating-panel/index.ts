import FloatingPanelShorthand from "./floating-panel.svelte";
import Body from "./floating-panel-body.svelte";
import CloseTrigger from "./floating-panel-close-trigger.svelte";
import Content from "./floating-panel-content.svelte";
import Control from "./floating-panel-control.svelte";
import DragTrigger from "./floating-panel-drag-trigger.svelte";
import Footer from "./floating-panel-footer.svelte";
import Header from "./floating-panel-header.svelte";
import Positioner from "./floating-panel-positioner.svelte";
import ResizeTrigger from "./floating-panel-resize-trigger.svelte";
import Root from "./floating-panel-root.svelte";
import StageTrigger from "./floating-panel-stage-trigger.svelte";
import Title from "./floating-panel-title.svelte";
import Trigger from "./floating-panel-trigger.svelte";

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
  Body,
  CloseTrigger,
  Content,
  Control,
  DragTrigger,
  Footer,
  Header,
  Positioner,
  ResizeTrigger,
  Root,
  StageTrigger,
  Title,
  Trigger,
});

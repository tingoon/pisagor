import Banner from "./app-shell-banner.svelte";
import Content from "./app-shell-content.svelte";
import Header from "./app-shell-header.svelte";
import Inspector from "./app-shell-inspector.svelte";
import InspectorContent from "./app-shell-inspector-content.svelte";
import InspectorFooter from "./app-shell-inspector-footer.svelte";
import InspectorHeader from "./app-shell-inspector-header.svelte";
import InspectorTrigger from "./app-shell-inspector-trigger.svelte";
import Main from "./app-shell-main.svelte";
import Navigation from "./app-shell-navigation.svelte";
import Panel from "./app-shell-panel.svelte";
import PanelContent from "./app-shell-panel-content.svelte";
import PanelFooter from "./app-shell-panel-footer.svelte";
import PanelHeader from "./app-shell-panel-header.svelte";
import PanelTrigger from "./app-shell-panel-trigger.svelte";
import Rail from "./app-shell-rail.svelte";
import RailItem from "./app-shell-rail-item.svelte";
import Root from "./app-shell-root.svelte";

export type {
  AppShellPlacement,
  AppShellRailState,
  AppShellRegionPosition,
  AppShellRegionVar,
  AppShellResizableProps,
  AppShellResizeHandlePosition,
  AppShellSideState,
} from "./app-shell.context";
export { useAppShell } from "./app-shell.context";
export { useAppShellRail } from "./rail.context";

export const AppShell = Object.assign(Root, {
  Banner,
  Content,
  Header,
  Inspector,
  InspectorContent,
  InspectorFooter,
  InspectorHeader,
  InspectorTrigger,
  Main,
  Navigation,
  Panel,
  PanelContent,
  PanelFooter,
  PanelHeader,
  PanelTrigger,
  Rail,
  RailItem,
});

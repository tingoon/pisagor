import ShellBanner from "./app-shell-banner.svelte";
import ShellContent from "./app-shell-content.svelte";
import ShellHeader from "./app-shell-header.svelte";
import ShellInspector from "./app-shell-inspector.svelte";
import ShellInspectorContent from "./app-shell-inspector-content.svelte";
import ShellInspectorFooter from "./app-shell-inspector-footer.svelte";
import ShellInspectorHeader from "./app-shell-inspector-header.svelte";
import ShellInspectorTrigger from "./app-shell-inspector-trigger.svelte";
import ShellMain from "./app-shell-main.svelte";
import ShellNavigation from "./app-shell-navigation.svelte";
import ShellPanel from "./app-shell-panel.svelte";
import ShellPanelContent from "./app-shell-panel-content.svelte";
import ShellPanelFooter from "./app-shell-panel-footer.svelte";
import ShellPanelHeader from "./app-shell-panel-header.svelte";
import ShellPanelTrigger from "./app-shell-panel-trigger.svelte";
import ShellRail from "./app-shell-rail.svelte";
import ShellRailItem from "./app-shell-rail-item.svelte";
import ShellRoot from "./app-shell-root.svelte";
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

export const AppShell = Object.assign(AppShellRoot, {
  Banner: ShellBanner,
  Content: ShellContent,
  Header: ShellHeader,
  Inspector: ShellInspector,
  InspectorContent: ShellInspectorContent,
  InspectorFooter: ShellInspectorFooter,
  InspectorHeader: ShellInspectorHeader,
  InspectorTrigger: ShellInspectorTrigger,
  Main: ShellMain,
  Navigation: ShellNavigation,
  Panel: ShellPanel,
  PanelContent: ShellPanelContent,
  PanelFooter: ShellPanelFooter,
  PanelHeader: ShellPanelHeader,
  PanelTrigger: ShellPanelTrigger,
  Rail: ShellRail,
  RailItem: ShellRailItem,
});

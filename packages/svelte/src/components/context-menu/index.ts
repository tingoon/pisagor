import { DropdownMenu } from "../dropdown-menu";
import Menu from "./context-menu.svelte";
import MenuContextTrigger from "./context-menu-context-trigger.svelte";
import MenuShortcut from "./context-menu-shortcut.svelte";
export const ContextMenu = Object.assign(ContextMenuShorthand, {
  Arrow: DropdownMenu,
  ArrowTip: DropdownMenu,
  CheckboxItem: DropdownMenu,
  Content: DropdownMenu,
  ContextTrigger: MenuContextTrigger,
  Indicator: DropdownMenu,
  Item: DropdownMenu,
  ItemGroup: DropdownMenu,
  ItemGroupLabel: DropdownMenu,
  ItemIndicator: DropdownMenu,
  ItemText: DropdownMenu,
  Positioner: DropdownMenu,
  RadioItem: DropdownMenu,
  RadioItemGroup: DropdownMenu,
  Root: DropdownMenu,
  Separator: DropdownMenu,
  Shortcut: MenuShortcut,
  Sub: DropdownMenu,
  TriggerItem: DropdownMenu,
});

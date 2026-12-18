import Menu from "./dropdown-menu.svelte";
import MenuArrow from "./dropdown-menu-arrow.svelte";
import MenuArrowTip from "./dropdown-menu-arrow-tip.svelte";
import MenuCheckboxItem from "./dropdown-menu-checkbox-item.svelte";
import MenuContent from "./dropdown-menu-content.svelte";
import MenuIndicator from "./dropdown-menu-indicator.svelte";
import MenuItem from "./dropdown-menu-item.svelte";
import MenuItemGroup from "./dropdown-menu-item-group.svelte";
import MenuItemGroupLabel from "./dropdown-menu-item-group-label.svelte";
import MenuItemIndicator from "./dropdown-menu-item-indicator.svelte";
import MenuItemText from "./dropdown-menu-item-text.svelte";
import MenuPositioner from "./dropdown-menu-positioner.svelte";
import MenuQuickItem from "./dropdown-menu-quick-item.svelte";
import MenuRadioItem from "./dropdown-menu-radio-item.svelte";
import MenuRadioItemGroup from "./dropdown-menu-radio-item-group.svelte";
import MenuRoot from "./dropdown-menu-root.svelte";
import MenuSeparator from "./dropdown-menu-separator.svelte";
import MenuShortcut from "./dropdown-menu-shortcut.svelte";
import MenuSub from "./dropdown-menu-sub.svelte";
import MenuTrigger from "./dropdown-menu-trigger.svelte";
import MenuTriggerItem from "./dropdown-menu-trigger-item.svelte";
export const DropdownMenu = Object.assign(DropdownMenuShorthand, {
  Arrow: MenuArrow,
  ArrowTip: MenuArrowTip,
  CheckboxItem: MenuCheckboxItem,
  Content: MenuContent,
  Indicator: MenuIndicator,
  Item: MenuCheckboxItem,
  ItemGroup: MenuItemGroup,
  ItemGroupLabel: MenuItemGroupLabel,
  ItemIndicator: MenuItemIndicator,
  ItemText: MenuItemText,
  Positioner: MenuPositioner,
  QuickItem: MenuQuickItem,
  RadioItem: MenuRadioItem,
  RadioItemGroup: MenuRadioItemGroup,
  Root: MenuRoot,
  Separator: MenuSeparator,
  Shortcut: MenuShortcut,
  Sub: MenuSub,
  Trigger: MenuTrigger,
  TriggerItem: MenuTriggerItem,
});

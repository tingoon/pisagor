import MenuContent from "./navigation-menu-content.svelte";
import MenuIndicator from "./navigation-menu-indicator.svelte";
import MenuItem from "./navigation-menu-item.svelte";
import MenuLink from "./navigation-menu-link.svelte";
import MenuList from "./navigation-menu-list.svelte";
import MenuRoot from "./navigation-menu-root.svelte";
import MenuTrigger from "./navigation-menu-trigger.svelte";
export const NavigationMenu = Object.assign(NavigationMenuRoot, {
  Content: MenuContent,
  Indicator: MenuIndicator,
  Item: MenuItem,
  Link: MenuLink,
  List: MenuList,
  Trigger: MenuTrigger,
});

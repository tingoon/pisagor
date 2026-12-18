import NavigationItem from "./bottom-navigation-item.svelte";
import NavigationItemIcon from "./bottom-navigation-item-icon.svelte";
import NavigationItemLabel from "./bottom-navigation-item-label.svelte";
import NavigationList from "./bottom-navigation-list.svelte";
import NavigationRoot from "./bottom-navigation-root.svelte";
export const BottomNavigation = Object.assign(BottomNavigationRoot, {
  Item: NavigationItem,
  ItemIcon: NavigationItemIcon,
  ItemLabel: NavigationItemLabel,
  List: NavigationList,
});

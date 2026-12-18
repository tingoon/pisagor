import Item from "./bottom-navigation-item.svelte";
import ItemIcon from "./bottom-navigation-item-icon.svelte";
import ItemLabel from "./bottom-navigation-item-label.svelte";
import List from "./bottom-navigation-list.svelte";
import Root from "./bottom-navigation-root.svelte";

export const BottomNavigation = Object.assign(Root, {
  Item,
  ItemIcon,
  ItemLabel,
  List,
});

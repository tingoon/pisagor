import Content from "./navigation-menu-content.svelte";
import Indicator from "./navigation-menu-indicator.svelte";
import Item from "./navigation-menu-item.svelte";
import Link from "./navigation-menu-link.svelte";
import List from "./navigation-menu-list.svelte";
import Root from "./navigation-menu-root.svelte";
import Trigger from "./navigation-menu-trigger.svelte";

export const NavigationMenu = Object.assign(Root, {
  Content,
  Indicator,
  Item,
  Link,
  List,
  Trigger,
});

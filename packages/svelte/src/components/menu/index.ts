import Group from "./menu-group.svelte";
import GroupLabel from "./menu-group-label.svelte";
import Item from "./menu-item.svelte";
import Link from "./menu-link.svelte";
import List from "./menu-list.svelte";
import Root from "./menu-root.svelte";
import Separator from "./menu-separator.svelte";
import Shortcut from "./menu-shortcut.svelte";

export const Menu = Object.assign(Root, {
  Group,
  GroupLabel,
  Item,
  Link,
  List,
  Root,
  Separator,
  Shortcut,
});

import Handle from "./sortable-handle.svelte";
import Item from "./sortable-item.svelte";
import ItemContent from "./sortable-item-content.svelte";
import Root from "./sortable-root.svelte";

export const Sortable = Object.assign(Root, {
  Handle,
  Item,
  ItemContent,
});

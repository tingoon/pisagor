import List from "./data-list.svelte";
import ListItem from "./data-list-item.svelte";
import ListRoot from "./data-list-root.svelte";
export const DataList = Object.assign(DataListShorthand, {
  Item: ListItem,
  Root: ListRoot,
});

import Group from "./toggle-group.svelte";
import GroupItem from "./toggle-group-item.svelte";
import GroupRoot from "./toggle-group-root.svelte";
export const ToggleGroup = Object.assign(ToggleGroupShorthand, {
  Item: GroupItem,
  Root: GroupRoot,
});

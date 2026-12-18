import GroupRoot from "./button-group-root.svelte";
import GroupSeparator from "./button-group-separator.svelte";
import GroupText from "./button-group-text.svelte";
export const ButtonGroup = Object.assign(ButtonGroupRoot, {
  Separator: GroupSeparator,
  Text: GroupText,
});

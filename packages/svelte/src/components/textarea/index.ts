import TextareaShorthand from "./textarea.svelte";
import ClearableRoot from "./textarea-clearable-root.svelte";
import Group from "./textarea-group.svelte";
import Root from "./textarea-root.svelte";

export const Textarea = Object.assign(TextareaShorthand, {
  ClearableRoot,
  Group,
  Root,
});

import GroupAddon from "./input-group-addon.svelte";
import GroupButton from "./input-group-button.svelte";
import GroupInput from "./input-group-input.svelte";
import GroupRoot from "./input-group-root.svelte";
import GroupText from "./input-group-text.svelte";
import GroupTextarea from "./input-group-textarea.svelte";
export const InputGroup = Object.assign(InputGroupRoot, {
  Addon: GroupAddon,
  Button: GroupButton,
  Input: GroupInput,
  Text: GroupText,
  Textarea: GroupTextarea,
});

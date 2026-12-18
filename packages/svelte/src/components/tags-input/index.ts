import { TagsInput as TagsInputPrimitive } from "@ark-ui/svelte";
import Input from "./tags-input.svelte";
import InputClearTrigger from "./tags-input-clear-trigger.svelte";
import InputControl from "./tags-input-control.svelte";
import InputInput from "./tags-input-input.svelte";
import InputItem from "./tags-input-item.svelte";
import InputItemDeleteTrigger from "./tags-input-item-delete-trigger.svelte";
import InputItemInput from "./tags-input-item-input.svelte";
import InputItemPreview from "./tags-input-item-preview.svelte";
import InputItemText from "./tags-input-item-text.svelte";
import InputLabel from "./tags-input-label.svelte";
import InputRoot from "./tags-input-root.svelte";
import InputRootProvider from "./tags-input-root-provider.svelte";
export type {
  TagsInputClearTriggerProps,
  TagsInputControlProps,
  TagsInputInputProps,
  TagsInputItemDeleteTriggerProps,
  TagsInputItemInputProps,
  TagsInputItemPreviewProps,
  TagsInputItemTextProps,
  TagsInputLabelProps,
} from "@ark-ui/svelte";

export const TagsInput = Object.assign(TagsInputShorthand, {
  Context: TagsInputPrimitive,
});

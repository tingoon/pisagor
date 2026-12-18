import { RadioGroup as RadioGroupPrimitive } from "@ark-ui/svelte";
import Group from "./radio-group.svelte";
import GroupItem from "./radio-group-item.svelte";
import GroupItemControl from "./radio-group-item-control.svelte";
import GroupItemText from "./radio-group-item-text.svelte";
import GroupLabel from "./radio-group-label.svelte";
import GroupRoot from "./radio-group-root.svelte";
export type {
  RadioGroupItemControlProps,
  RadioGroupItemHiddenInputProps,
  RadioGroupItemProps,
  RadioGroupItemTextProps,
  RadioGroupLabelProps,
} from "@ark-ui/svelte";

export const RadioGroup = Object.assign(RadioGroupShorthand, {
  Item: GroupItem,
  ItemControl: GroupItemControl,
  ItemHiddenInput: RadioGroupPrimitive,
  ItemText: GroupItemText,
  Label: GroupLabel,
  Root: GroupRoot,
});

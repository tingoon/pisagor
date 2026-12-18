import { RadioGroup as RadioGroupPrimitive } from "@ark-ui/svelte";
import RadioGroupShorthand from "./radio-group.svelte";
import Item from "./radio-group-item.svelte";
import ItemControl from "./radio-group-item-control.svelte";
import ItemText from "./radio-group-item-text.svelte";
import Label from "./radio-group-label.svelte";
import Root from "./radio-group-root.svelte";

export type {
  RadioGroupItemControlProps,
  RadioGroupItemHiddenInputProps,
  RadioGroupItemProps,
  RadioGroupItemTextProps,
  RadioGroupLabelProps,
} from "@ark-ui/svelte";

export const RadioGroup = Object.assign(RadioGroupShorthand, {
  Item,
  ItemControl,
  ItemHiddenInput: RadioGroupPrimitive.ItemHiddenInput,
  ItemText,
  Label,
  Root,
});

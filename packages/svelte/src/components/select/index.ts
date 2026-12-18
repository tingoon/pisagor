import { Select as SelectPrimitive } from "@ark-ui/svelte";
import SelectShorthand from "./select.svelte";
import ClearTrigger from "./select-clear-trigger.svelte";
import Content from "./select-content.svelte";
import Empty from "./select-empty.svelte";
import Item from "./select-item.svelte";
import ItemGroup from "./select-item-group.svelte";
import ItemGroupLabel from "./select-item-group-label.svelte";
import Root from "./select-root.svelte";
import Separator from "./select-separator.svelte";
import Trigger from "./select-trigger.svelte";
import ValueText from "./select-value-text.svelte";

export const Select = Object.assign(SelectShorthand, {
  ClearTrigger,
  Content,
  Context: SelectPrimitive.Context,
  Empty,
  Item,
  ItemGroup,
  ItemGroupLabel,
  Root,
  Separator,
  Trigger,
  ValueText,
});

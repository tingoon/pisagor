import { SegmentGroup as SegmentGroupPrimitive } from "@ark-ui/svelte";
import Indicator from "./segment-group-indicator.svelte";
import Item from "./segment-group-item.svelte";
import ItemControl from "./segment-group-item-control.svelte";
import ItemText from "./segment-group-item-text.svelte";
import Root from "./segment-group-root.svelte";
import SegmentGroupShorthand from "./segment-group-shorthand.svelte";

export type {
  SegmentGroupIndicatorProps,
  SegmentGroupItemControlProps,
  SegmentGroupItemHiddenInputProps,
  SegmentGroupItemProps,
  SegmentGroupItemTextProps,
} from "@ark-ui/svelte";

export const SegmentGroup = Object.assign(SegmentGroupShorthand, {
  Indicator,
  Item,
  ItemControl,
  ItemHiddenInput: SegmentGroupPrimitive.ItemHiddenInput,
  ItemText,
  Root,
});

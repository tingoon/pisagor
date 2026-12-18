import { SegmentGroup as SegmentGroupPrimitive } from "@ark-ui/svelte";
import GroupIndicator from "./segment-group-indicator.svelte";
import GroupItem from "./segment-group-item.svelte";
import GroupItemControl from "./segment-group-item-control.svelte";
import GroupItemText from "./segment-group-item-text.svelte";
import GroupRoot from "./segment-group-root.svelte";
import GroupShorthand from "./segment-group-shorthand.svelte";
export type {
  SegmentGroupIndicatorProps,
  SegmentGroupItemControlProps,
  SegmentGroupItemHiddenInputProps,
  SegmentGroupItemProps,
  SegmentGroupItemTextProps,
} from "@ark-ui/svelte";

export const SegmentGroup = Object.assign(GroupShorthand, {
  Indicator: GroupIndicator,
  Item: GroupItem,
  ItemControl: GroupItemControl,
  ItemHiddenInput: SegmentGroupPrimitive,
  ItemText: GroupItemText,
  Root: GroupRoot,
});

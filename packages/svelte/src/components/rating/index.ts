import { RatingGroup as RatingGroupPrimitive } from "@ark-ui/svelte";
import RatingShorthand from "./rating.svelte";
import Control from "./rating-control.svelte";
import Indicator from "./rating-indicator.svelte";
import Item from "./rating-item.svelte";
import Root from "./rating-root.svelte";
export const Rating = Object.assign(RatingShorthand, {
  Context: RatingGroupPrimitive,
  Control,
  HiddenInput: RatingGroupPrimitive,
  Indicator,
  Item,
  ItemContext: RatingGroupPrimitive,
  Root,
});

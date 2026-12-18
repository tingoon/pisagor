import AutoplayIndicator from "./carousel-autoplay-indicator.svelte";
import AutoplayTrigger from "./carousel-autoplay-trigger.svelte";
import Control from "./carousel-control.svelte";
import Indicator from "./carousel-indicator.svelte";
import IndicatorGroup from "./carousel-indicator-group.svelte";
import Item from "./carousel-item.svelte";
import ItemGroup from "./carousel-item-group.svelte";
import NextTrigger from "./carousel-next-trigger.svelte";
import PrevTrigger from "./carousel-prev-trigger.svelte";
import ProgressText from "./carousel-progress-text.svelte";
import Root from "./carousel-root.svelte";
import CarouselShorthand from "./carousel-shorthand.svelte";

export type {
  CarouselAutoplayIndicatorProps,
  CarouselAutoplayTriggerProps,
  CarouselNextTriggerProps,
  CarouselPrevTriggerProps,
} from "@ark-ui/svelte";

export const Carousel = Object.assign(CarouselShorthand, {
  AutoplayIndicator,
  AutoplayTrigger,
  Control,
  Indicator,
  IndicatorGroup,
  Item,
  ItemGroup,
  NextTrigger,
  PrevTrigger,
  ProgressText,
  Root,
});

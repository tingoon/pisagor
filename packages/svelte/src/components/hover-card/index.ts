import HoverCardShorthand from "./hover-card.svelte";
import Arrow from "./hover-card-arrow.svelte";
import ArrowTip from "./hover-card-arrow-tip.svelte";
import Content from "./hover-card-content.svelte";
import Positioner from "./hover-card-positioner.svelte";
import Root from "./hover-card-root.svelte";
import Trigger from "./hover-card-trigger.svelte";

export type {
  HoverCardArrowProps,
  HoverCardArrowTipProps,
  HoverCardContentProps,
  HoverCardPositionerProps,
  HoverCardTriggerProps,
} from "@ark-ui/svelte";

export const HoverCard = Object.assign(HoverCardShorthand, {
  Arrow,
  ArrowTip,
  Content,
  Positioner,
  Root,
  Trigger,
});

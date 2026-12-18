import Card from "./hover-card.svelte";
import CardArrow from "./hover-card-arrow.svelte";
import CardArrowTip from "./hover-card-arrow-tip.svelte";
import CardContent from "./hover-card-content.svelte";
import CardPositioner from "./hover-card-positioner.svelte";
import CardRoot from "./hover-card-root.svelte";
import CardTrigger from "./hover-card-trigger.svelte";
export type {
  HoverCardArrowProps,
  HoverCardArrowTipProps,
  HoverCardContentProps,
  HoverCardPositionerProps,
  HoverCardTriggerProps,
} from "@ark-ui/svelte";

export const HoverCard = Object.assign(HoverCardShorthand, {
  Arrow: CardArrow,
  ArrowTip: CardArrowTip,
  Content: CardContent,
  Positioner: CardPositioner,
  Root: CardRoot,
  Trigger: CardTrigger,
});

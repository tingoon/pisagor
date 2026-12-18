import TooltipShorthand from "./tooltip.svelte";
import Arrow from "./tooltip-arrow.svelte";
import ArrowTip from "./tooltip-arrow-tip.svelte";
import Content from "./tooltip-content.svelte";
import Positioner from "./tooltip-positioner.svelte";
import Root from "./tooltip-root.svelte";
import Trigger from "./tooltip-trigger.svelte";

export type {
  TooltipArrowProps,
  TooltipArrowTipProps,
  TooltipContentProps,
  TooltipPositionerProps,
  TooltipTriggerProps,
} from "@ark-ui/svelte";

export const Tooltip = Object.assign(TooltipShorthand, {
  Arrow,
  ArrowTip,
  Content,
  Positioner,
  Root,
  Trigger,
});

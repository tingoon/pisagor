import PopoverShorthand from "./popover.svelte";
import Anchor from "./popover-anchor.svelte";
import Arrow from "./popover-arrow.svelte";
import ArrowTip from "./popover-arrow-tip.svelte";
import Body from "./popover-body.svelte";
import CloseTrigger from "./popover-close-trigger.svelte";
import Content from "./popover-content.svelte";
import Description from "./popover-description.svelte";
import Footer from "./popover-footer.svelte";
import Header from "./popover-header.svelte";
import Positioner from "./popover-positioner.svelte";
import Root from "./popover-root.svelte";
import Title from "./popover-title.svelte";
import Trigger from "./popover-trigger.svelte";

export type {
  PopoverAnchorProps,
  PopoverArrowProps,
  PopoverArrowTipProps,
  PopoverCloseTriggerProps,
  PopoverContentProps,
  PopoverDescriptionProps,
  PopoverPositionerProps,
  PopoverTitleProps,
  PopoverTriggerProps,
} from "@ark-ui/svelte";

export const Popover = Object.assign(PopoverShorthand, {
  Anchor,
  Arrow,
  ArrowTip,
  Body,
  CloseTrigger,
  Content,
  Description,
  Footer,
  Header,
  Positioner,
  Root,
  Title,
  Trigger,
});

import { Tour as TourPrimitive } from "@ark-ui/svelte";
import TourShorthand from "./tour.svelte";
import ActionTrigger from "./tour-action-trigger.svelte";
import Arrow from "./tour-arrow.svelte";
import ArrowTip from "./tour-arrow-tip.svelte";
import Backdrop from "./tour-backdrop.svelte";
import Body from "./tour-body.svelte";
import CloseTrigger from "./tour-close-trigger.svelte";
import Content from "./tour-content.svelte";
import Control from "./tour-control.svelte";
import Description from "./tour-description.svelte";
import Header from "./tour-header.svelte";
import Positioner from "./tour-positioner.svelte";
import ProgressText from "./tour-progress-text.svelte";
import Root from "./tour-root.svelte";
import Spotlight from "./tour-spotlight.svelte";
import Title from "./tour-title.svelte";

export type {
  TourActionTriggerProps,
  TourArrowProps,
  TourArrowTipProps,
  TourBackdropProps,
  TourCloseTriggerProps,
  TourContentProps,
  TourControlProps,
  TourDescriptionProps,
  TourPositionerProps,
  TourProgressTextProps,
  TourSpotlightProps,
  TourStepDetails,
  TourTitleProps,
  UseTourProps,
  UseTourReturn,
} from "@ark-ui/svelte";
export { useTour, useTourContext } from "@ark-ui/svelte";

export const Tour = Object.assign(TourShorthand, {
  ActionTrigger,
  Actions: TourPrimitive.Actions,
  Arrow,
  ArrowTip,
  Backdrop,
  Body,
  CloseTrigger,
  Content,
  Control,
  Description,
  Header,
  Positioner,
  ProgressText,
  Root,
  Spotlight,
  Title,
});

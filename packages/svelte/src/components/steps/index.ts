import StepsShorthand from "./steps.svelte";
import CompletedContent from "./steps-completed-content.svelte";
import Content from "./steps-content.svelte";
import Description from "./steps-description.svelte";
import Indicator from "./steps-indicator.svelte";
import Item from "./steps-item.svelte";
import List from "./steps-list.svelte";
import NextTrigger from "./steps-next-trigger.svelte";
import PrevTrigger from "./steps-prev-trigger.svelte";
import Root from "./steps-root.svelte";
import Separator from "./steps-separator.svelte";
import Title from "./steps-title.svelte";
import Trigger from "./steps-trigger.svelte";

export type {
  StepsCompletedContentProps,
  StepsContentProps,
  StepsIndicatorProps,
  StepsListProps,
  StepsNextTriggerProps,
  StepsPrevTriggerProps,
  StepsSeparatorProps,
  StepsTriggerProps,
} from "@ark-ui/svelte";

export const Steps = Object.assign(StepsShorthand, {
  CompletedContent,
  Content,
  Description,
  Indicator,
  Item,
  List,
  NextTrigger,
  PrevTrigger,
  Root,
  Separator,
  Title,
  Trigger,
});

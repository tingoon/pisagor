import TimerShorthand from "./timer.svelte";
import ActionTrigger from "./timer-action-trigger.svelte";
import Area from "./timer-area.svelte";
import Control from "./timer-control.svelte";
import Item from "./timer-item.svelte";
import ItemGroup from "./timer-item-group.svelte";
import ItemLabel from "./timer-item-label.svelte";
import Pause from "./timer-pause.svelte";
import Play from "./timer-play.svelte";
import Reset from "./timer-reset.svelte";
import Restart from "./timer-restart.svelte";
import Resume from "./timer-resume.svelte";
import Root from "./timer-root.svelte";
import Separator from "./timer-separator.svelte";
import Start from "./timer-start.svelte";

export type {
  TimerActionTriggerProps,
  TimerAreaProps,
  TimerControlProps,
  TimerItemProps,
  TimerSeparatorProps,
} from "@ark-ui/svelte";

export const Timer = Object.assign(TimerShorthand, {
  ActionTrigger,
  Area,
  Control,
  Item,
  ItemGroup,
  ItemLabel,
  Pause,
  Play,
  Reset,
  Restart,
  Resume,
  Root,
  Separator,
  Start,
});

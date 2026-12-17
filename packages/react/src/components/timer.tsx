import { Timer as ArkTimer, useTimerContext } from "@ark-ui/react/timer";
import type {
  TimerActionTriggerProps,
  TimerRootProps as TimerRootPrimitiveProps,
} from "@ark-ui/react/timer";
import {
  ArrowCounterClockwiseIcon,
  PauseIcon,
  PlayIcon,
} from "@phosphor-icons/react";
import type {
  TimerContract,
  TimerItemGroupRootContract,
  TimerRootContract,
} from "@pisagor/contracts";
import { timerItemGroupRecipe, timerRecipe } from "@pisagor/recipes";
import type { ComponentProps, ComponentPropsWithRef } from "react";
import { Fragment, use } from "react";
import { createSlotContext } from "../internal";
import { Button } from "./button";
import { type MessageKey, useLocale } from "./provider/context";

// #region Context
const { withContext: withTimerContext, withProvider: withTimerProvider } =
  createSlotContext({
    name: "Timer",
    recipe: timerRecipe,
  });

const {
  Context: TimerItemGroupStylesContext,
  withContext: withTimerItemGroupContext,
  withProvider: withTimerItemGroupProvider,
} = createSlotContext({
  // Same scope as Timer so recipe selectors ([data-scope=timer]) keep matching.
  name: "Timer",
  recipe: timerItemGroupRecipe,
});
// #endregion

// #region Types
type TimerUnit = "days" | "hours" | "minutes" | "seconds";

export interface TimerItemGroupProps
  extends ComponentPropsWithRef<"div">, TimerItemGroupRootContract {
  /**
   * The orientation of the timer item group.
   *
   * @defaultValue "vertical"
   */
  orientation?: "horizontal" | "vertical";
}

export type TimerActionProps = Omit<TimerActionTriggerProps, "action">;

export type TimerRootProps = TimerRootPrimitiveProps & TimerRootContract;

export interface TimerProps
  extends Omit<TimerRootProps, "children">, TimerContract {
  /**
   * Units to render, each with a localized label.
   *
   * @defaultValue ["hours", "minutes", "seconds"]
   */
  units?: TimerUnit[];
  /**
   * Whether to render play/pause and reset buttons.
   *
   * @defaultValue false
   */
  showControls?: boolean;
}

export type TimerItemLabelProps = ComponentPropsWithRef<"div">;
// #endregion

// #region Anatomy
const Root = withTimerProvider(ArkTimer.Root, "root");

const TimerArea = withTimerContext(ArkTimer.Area, "area");

const TimerItemGroupBase = withTimerItemGroupProvider("div", {
  slot: "root",
  name: "ItemGroup",
});

function TimerItemGroup({
  orientation = "vertical",
  ...rest
}: TimerItemGroupProps) {
  return (
    <TimerItemGroupBase
      {...rest}
      data-orientation={orientation}
      data-part="item-group"
    />
  );
}

/**
 * Usable inside or outside `Timer.ItemGroup` (falls back to the default
 * item-group recipe).
 */
function TimerItem({
  className,
  ...rest
}: ComponentProps<typeof ArkTimer.Item>) {
  const styles = use(TimerItemGroupStylesContext);
  const slots = styles?.slots ?? timerItemGroupRecipe();

  return (
    <ArkTimer.Item
      data-part="item"
      data-scope="timer"
      {...rest}
      className={slots.item({ className })}
    />
  );
}

const TimerItemLabel = withTimerItemGroupContext("div", {
  slot: "label",
  name: "ItemLabel",
});

const TimerSeparator = withTimerContext(ArkTimer.Separator, "separator");

const TimerControl = withTimerContext(ArkTimer.Control, "control");

const TimerActionTrigger = withTimerContext(
  ArkTimer.ActionTrigger,
  "actionTrigger",
);

function TimerPause(props: TimerActionProps) {
  const { m } = useLocale();

  return (
    <TimerActionTrigger
      {...props}
      action="pause"
      aria-label={m("timer.pause")}
    />
  );
}

function TimerResume(props: TimerActionProps) {
  const { m } = useLocale();

  return (
    <TimerActionTrigger
      {...props}
      action="resume"
      aria-label={m("timer.resume")}
    />
  );
}

function TimerStart(props: TimerActionProps) {
  const { m } = useLocale();

  return (
    <TimerActionTrigger
      {...props}
      action="start"
      aria-label={m("timer.start")}
    />
  );
}

function TimerReset(props: TimerActionProps) {
  const { m } = useLocale();

  return (
    <TimerActionTrigger
      {...props}
      action="reset"
      aria-label={m("timer.reset")}
    />
  );
}

function TimerRestart(props: TimerActionProps) {
  const { m } = useLocale();

  return (
    <TimerActionTrigger
      {...props}
      action="restart"
      aria-label={m("timer.restart")}
    />
  );
}

function TimerPlay(props: TimerActionProps) {
  const { paused, running } = useTimerContext();

  if (running) {
    return <TimerPause {...props} />;
  }

  if (paused) {
    return <TimerResume {...props} />;
  }

  return <TimerStart {...props} />;
}
// #endregion

// #region Shorthand
/** Play/pause toggle with a matching icon. */
function ShorthandPlay({ className }: { className?: string }) {
  const { running } = useTimerContext();

  return (
    <TimerPlay
      className={className}
      render={
        <Button size="icon-sm" variant="ghost">
          {running ? <PauseIcon /> : <PlayIcon />}
        </Button>
      }
    />
  );
}

export function TimerShorthand({
  classNames,
  showControls = false,
  units = ["hours", "minutes", "seconds"],
  ...rest
}: TimerProps) {
  const { m } = useLocale();

  return (
    <Root {...rest}>
      <TimerArea className={classNames?.area}>
        {units.map((unit, index) => (
          <Fragment key={unit}>
            {index > 0 && (
              <TimerSeparator className={classNames?.separator}>
                :
              </TimerSeparator>
            )}
            <TimerItemGroup>
              <TimerItem type={unit} />
              <TimerItemLabel>
                {m(`timer.${unit}` as MessageKey)}
              </TimerItemLabel>
            </TimerItemGroup>
          </Fragment>
        ))}
      </TimerArea>

      {showControls && (
        <TimerControl className={classNames?.control}>
          <ShorthandPlay className={classNames?.actionTrigger} />
          <TimerReset
            className={classNames?.actionTrigger}
            render={
              <Button size="icon-sm" variant="ghost">
                <ArrowCounterClockwiseIcon />
              </Button>
            }
          />
        </TimerControl>
      )}
    </Root>
  );
}
// #endregion

export type {
  TimerActionTriggerProps,
  TimerAreaProps,
  TimerControlProps,
  TimerItemProps,
  TimerSeparatorProps,
} from "@ark-ui/react/timer";

export const Timer = Object.assign(TimerShorthand, {
  ActionTrigger: TimerActionTrigger,
  Area: TimerArea,
  Control: TimerControl,
  Item: TimerItem,
  ItemGroup: TimerItemGroup,
  ItemLabel: TimerItemLabel,
  Pause: TimerPause,
  Play: TimerPlay,
  Reset: TimerReset,
  Restart: TimerRestart,
  Resume: TimerResume,
  Root,
  Separator: TimerSeparator,
  Start: TimerStart,
});

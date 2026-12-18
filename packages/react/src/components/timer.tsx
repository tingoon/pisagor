import { Timer as ArkTimer, useTimerContext } from "@ark-ui/react/timer";
import {
  ArrowCounterClockwiseIcon,
  PauseIcon,
  PlayIcon,
} from "@phosphor-icons/react";
import { timerItemGroupRecipe, timerRecipe } from "@pisagor/recipes";
import type { ComponentProps, ComponentPropsWithRef } from "react";
import { Fragment, use } from "react";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { type MessageKey, useLocale } from "./provider/context";

// #region Anatomy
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
  // Same scope as Timer so recipe selectors ([data-timer-root]) keep matching.
  name: "Timer",
  recipe: timerItemGroupRecipe,
});

const Root = withTimerProvider(ArkTimer.Root, "root");

const Area = withTimerContext(ArkTimer.Area, "area");

const ItemGroupBase = withTimerItemGroupProvider("div", {
  slot: "itemGroup",
  name: "ItemGroup",
});

function ItemGroup({ orientation = "vertical", ...rest }: TimerItemGroupProps) {
  return (
    <ItemGroupBase
      {...rest}
      data-orientation={orientation}
      data-timer-item-group=""
    />
  );
}

/**
 * Usable inside or outside `Timer.ItemGroup` (falls back to the default
 * item-group recipe).
 */
function Item({ className, ...rest }: ComponentProps<typeof ArkTimer.Item>) {
  const styles = use(TimerItemGroupStylesContext);
  const slots = styles?.slots ?? timerItemGroupRecipe();

  return (
    <ArkTimer.Item
      data-timer-item=""
      {...rest}
      className={slots.item({ className })}
    />
  );
}

const ItemLabel = withTimerItemGroupContext("div", {
  slot: "itemLabel",
  name: "ItemLabel",
});

const Separator = withTimerContext(ArkTimer.Separator, "separator");

const Control = withTimerContext(ArkTimer.Control, "control");

const ActionTrigger = withTimerContext(ArkTimer.ActionTrigger, "actionTrigger");

function Pause(props: TimerActionProps) {
  const { m } = useLocale();

  return (
    <ActionTrigger {...props} action="pause" aria-label={m("timer.pause")} />
  );
}

function Resume(props: TimerActionProps) {
  const { m } = useLocale();

  return (
    <ActionTrigger {...props} action="resume" aria-label={m("timer.resume")} />
  );
}

function Start(props: TimerActionProps) {
  const { m } = useLocale();

  return (
    <ActionTrigger {...props} action="start" aria-label={m("timer.start")} />
  );
}

function Reset(props: TimerActionProps) {
  const { m } = useLocale();

  return (
    <ActionTrigger {...props} action="reset" aria-label={m("timer.reset")} />
  );
}

function Restart(props: TimerActionProps) {
  const { m } = useLocale();

  return (
    <ActionTrigger
      {...props}
      action="restart"
      aria-label={m("timer.restart")}
    />
  );
}

function Play(props: TimerActionProps) {
  const { paused, running } = useTimerContext();

  if (running) {
    return <Pause {...props} />;
  }

  if (paused) {
    return <Resume {...props} />;
  }

  return <Start {...props} />;
}
// #endregion

type Unit = "days" | "hours" | "minutes" | "seconds";

export interface TimerItemGroupProps extends ComponentPropsWithRef<"div"> {
  /**
   * The orientation of the timer item group.
   *
   * @defaultValue "vertical"
   */
  orientation?: "horizontal" | "vertical";
}

export type TimerActionProps = Omit<ArkTimer.ActionTriggerProps, "action">;

// #region Shorthand
/** Play/pause toggle with a matching icon. */
function ShorthandPlay({ className }: { className?: string }) {
  const { running } = useTimerContext();

  return (
    <Play
      className={className}
      render={
        <Button size="icon-sm" variant="ghost">
          {running ? <PauseIcon /> : <PlayIcon />}
        </Button>
      }
    />
  );
}

export interface TimerProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  /**
   * Units to render, each with a localized label.
   *
   * @defaultValue ["hours", "minutes", "seconds"]
   */
  units?: Unit[];
  /**
   * Whether to render play/pause and reset buttons.
   *
   * @defaultValue false
   */
  showControls?: boolean;
}

function TimerShorthand({
  showControls = false,
  units = ["hours", "minutes", "seconds"],
  ...rest
}: TimerProps) {
  const { m } = useLocale();

  return (
    <Root {...rest}>
      <Area>
        {units.map((unit, index) => (
          <Fragment key={unit}>
            {index > 0 && <Separator>:</Separator>}
            <ItemGroup>
              <Item type={unit} />
              <ItemLabel>{m(`timer.${unit}` as MessageKey)}</ItemLabel>
            </ItemGroup>
          </Fragment>
        ))}
      </Area>

      {showControls && (
        <Control>
          <ShorthandPlay />
          <Reset
            render={
              <Button size="icon-sm" variant="ghost">
                <ArrowCounterClockwiseIcon />
              </Button>
            }
          />
        </Control>
      )}
    </Root>
  );
}
// #endregion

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

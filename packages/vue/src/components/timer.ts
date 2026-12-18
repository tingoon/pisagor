import {
  type HTMLArkProps,
  type TimerActionTriggerProps,
  Timer as TimerPrimitive,
  useTimerContext as useTimer,
} from "@ark-ui/vue";
import type { TimerContract } from "@pisagor/contracts";
import { PhArrowCounterClockwise, PhPause, PhPlay } from "@phosphor-icons/vue";
import { timerItemGroupRecipe, timerRecipe } from "@pisagor/recipes";
import { cn, type MessageKey } from "@pisagor/utils";
import { defineComponent, h, type PropType } from "vue";
import { type ClassValue, createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext: withTimerContext, withProvider: withTimerProvider } =
  createSlotContext({
    name: "Timer",
    recipe: timerRecipe,
  });

const {
  useOptionalStyles: useOptionalTimerItemGroupStyles,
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

type ArkPart = Parameters<typeof h>[0];

export type TimerRootProps = {};

export interface TimerItemGroupProps {
  /**
   * The orientation of the timer item group.
   *
   * @defaultValue "vertical"
   */
  orientation?: "horizontal" | "vertical";
}

export type TimerActionProps = Omit<TimerActionTriggerProps, "action">;

export type TimerItemLabelProps = HTMLArkProps<"div">;

export type {
  TimerActionTriggerProps,
  TimerAreaProps,
  TimerControlProps,
  TimerItemProps,
  TimerSeparatorProps,
} from "@ark-ui/vue";
const Root = withTimerProvider(TimerPrimitive.Root, {
  name: "Root",
  slot: "root",
});

export const Area = withTimerContext(TimerPrimitive.Area, {
  name: "Area",
});

const ItemGroupBase = withTimerItemGroupProvider("div", {
  name: "ItemGroup",
  slot: "itemGroup",
});

const ItemGroup = defineComponent({
  inheritAttrs: false,
  name: "Timer.ItemGroup",
  props: {
    orientation: {
      default: "vertical",
      type: String as PropType<"horizontal" | "vertical">,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        ItemGroupBase,
        {
          ...attrs,
          "data-orientation": props.orientation,
          "data-part": "item-group",
        },
        slots,
      );
  },
});

/**
 * Usable inside or outside `Timer.ItemGroup` (falls back to the default
 * item-group recipe).
 */
const Item = defineComponent({
  inheritAttrs: false,
  name: "Timer.Item",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useOptionalTimerItemGroupStyles();

    return () =>
      h(
        TimerPrimitive.Item as ArkPart,
        {
          "data-part": "item",
          "data-scope": "timer",
          ...attrs,
          class: (styles?.slots ?? timerItemGroupRecipe()).item({
            class: cn(props.class),
          }),
        },
        slots,
      );
  },
});

const ItemLabel = withTimerItemGroupContext("div", {
  name: "ItemLabel",
  slot: "itemLabel",
});

const SeparatorBase = withTimerContext(TimerPrimitive.Separator, {
  name: "Separator",
});

const Separator = defineComponent({
  inheritAttrs: false,
  name: "Timer.Separator",
  setup(_, { attrs, slots }) {
    return () => h(SeparatorBase, attrs, () => slots.default?.() ?? ":");
  },
});

const Control = withTimerContext(TimerPrimitive.Control, {
  name: "Control",
});

const ActionTrigger = withTimerContext(TimerPrimitive.ActionTrigger, {
  name: "ActionTrigger",
});

function defineAction(action: TimerActionTriggerProps["action"], name: string) {
  return defineComponent({
    inheritAttrs: false,
    name,
    setup(_, { attrs, slots }) {
      const { m } = useLocale();

      return () =>
        h(
          ActionTrigger as ArkPart,
          { "aria-label": m(`timer.${action}`), ...attrs, action },
          slots,
        );
    },
  });
}

const Pause = defineAction("pause", "Timer.Pause");

const Resume = defineAction("resume", "Timer.Resume");

export const Start = defineAction("start", "Timer.Start");

const Reset = defineAction("reset", "Timer.Reset");

export const Restart = defineAction("restart", "Timer.Restart");

/** Renders Pause while running, Resume while paused, otherwise Start. */
export const Play = defineComponent({
  inheritAttrs: false,
  name: "Timer.Play",
  setup(_, { attrs, slots }) {
    const timer = useTimer();

    return () => {
      if (timer.value.running) {
        return h(Pause, attrs, slots);
      }

      if (timer.value.paused) {
        return h(Resume, attrs, slots);
      }

      return h(Start, attrs, slots);
    };
  },
});
// #endregion

// #region Shorthand
/** Play/pause toggle with a matching icon. */
const ShorthandPlay = defineComponent({
  name: "Timer.ShorthandPlay",
  props: { class: { default: undefined, type: String } },
  setup(props) {
    const timer = useTimer();

    return () =>
      h(Play, { asChild: true, class: props.class }, () =>
        h(Button, { size: "icon-sm", variant: "ghost" }, () =>
          h(timer.value.running ? PhPause : PhPlay),
        ),
      );
  },
});

export interface TimerProps extends TimerRootProps, TimerContract {
  /**
   * Whether to render play/pause and reset buttons.
   *
   * @defaultValue false
   */
  showControls?: boolean;
  /**
   * Units to render, each with a localized label.
   *
   * @defaultValue ["hours", "minutes", "seconds"]
   */
  units?: TimerUnit[];
}

export const TimerShorthand = defineComponent({
  inheritAttrs: false,
  name: "Timer",
  props: {
    classNames: {
      default: undefined,
      type: Object as PropType<TimerProps["classNames"]>,
    },
    showControls: { default: false, type: Boolean },
    units: {
      default: () => ["hours", "minutes", "seconds"],
      type: Array as PropType<TimerUnit[]>,
    },
  },
  setup(props, { attrs }) {
    const { m } = useLocale();

    return () => {
      const classNames = props.classNames;

      return h(Root as ArkPart, attrs, () => [
        h(Area, { class: classNames?.area }, () =>
          props.units.flatMap((unit, index) => [
            index > 0
              ? h(Separator, {
                  class: classNames?.separator,
                  key: `separator-${unit}`,
                })
              : null,
            h(ItemGroup, { key: unit }, () => [
              h(Item, { type: unit }),
              h(ItemLabel, null, () => m(`timer.${unit}` as MessageKey)),
            ]),
          ]),
        ),
        props.showControls
          ? h(Control, { class: classNames?.control }, () => [
              h(ShorthandPlay, { class: classNames?.actionTrigger }),
              h(
                Reset,
                { asChild: true, class: classNames?.actionTrigger },
                () =>
                  h(Button, { size: "icon-sm", variant: "ghost" }, () =>
                    h(PhArrowCounterClockwise),
                  ),
              ),
            ])
          : null,
      ]);
    };
  },
});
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

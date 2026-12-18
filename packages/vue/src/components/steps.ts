import { Steps as StepsPrimitive } from "@ark-ui/vue";
import { PhCaretLeft, PhCaretRight, PhCheck } from "@phosphor-icons/vue";
import type {
  StepsPresetItem as BaseStepsPresetItem,
  StepsContract,
} from "@pisagor/contracts";
import { stepsItemRecipe, stepsRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Slot recipe context
const {
  useStyles: useStepsStyles,
  withContext: withStepsContext,
  withProvider: withStepsProvider,
} = createSlotContext({
  name: "Steps",
  recipe: stepsRecipe,
});

const {
  useStyles,
  withContext: withStepsItemContext,
  withProvider: withStepsItemProvider,
} = createSlotContext({
  name: "Steps",
  recipe: stepsItemRecipe,
});
// #endregion

type ArkPart = Parameters<typeof h>[0];

// #region Types
export type StepsItemProps = {};

export type StepsRootProps = {};

/** Content for a shorthand item field: text, a vnode, or a render function. */
type StepsItemContent = VNodeChild | (() => VNodeChild);

export interface StepsPresetItem extends Omit<
  BaseStepsPresetItem,
  "content" | "description" | "icon" | "title"
> {
  content?: StepsItemContent;
  description?: StepsItemContent;
  icon?: StepsItemContent;
  title?: StepsItemContent;
}

export type {
  StepsCompletedContentProps,
  StepsContentProps,
  StepsIndicatorProps,
  StepsListProps,
  StepsNextTriggerProps,
  StepsPrevTriggerProps,
  StepsSeparatorProps,
  StepsTriggerProps,
} from "@ark-ui/vue";
// #endregion

// #region Parts
const Root = withStepsProvider(StepsPrimitive.Root, {
  name: "Root",
  slot: "root",
});

const List = withStepsContext(StepsPrimitive.List, {
  name: "List",
});

const Item = withStepsItemProvider(StepsPrimitive.Item, {
  name: "Item",
  slot: "item",
});

const Trigger = withStepsItemContext(StepsPrimitive.Trigger, {
  name: "Trigger",
});

const Indicator = withStepsItemContext(StepsPrimitive.Indicator, {
  name: "Indicator",
});

const Separator = withStepsItemContext(StepsPrimitive.Separator, {
  name: "Separator",
});

const Title = withStepsItemContext("span", {
  name: "Title",
});

const Description = withStepsItemContext("span", {
  name: "Description",
});

const Content = withStepsContext(StepsPrimitive.Content, {
  name: "Content",
});

const CompletedContent = withStepsContext(StepsPrimitive.CompletedContent, {
  name: "CompletedContent",
});

const PrevTrigger = withStepsContext(StepsPrimitive.PrevTrigger, {
  name: "PrevTrigger",
});

const NextTrigger = withStepsContext(StepsPrimitive.NextTrigger, {
  name: "NextTrigger",
});
// #endregion

// #region Shorthand
function renderContent(value: StepsItemContent): VNodeChild {
  return typeof value === "function" ? value() : value;
}

/** Shorthand indicator: shows its children until complete, then a check. */
const ShorthandIndicator = defineComponent({
  name: "Steps.ShorthandIndicator",
  setup(_, { slots }) {
    const styles = useStyles();

    return () =>
      h(Indicator, null, () => [
        h("span", { class: styles.slots.label() }, slots.default?.()),
        h(PhCheck, { class: styles.slots.check() }),
      ]);
  },
});

/** Stacks the title and description inside the trigger. */
const ShorthandText = defineComponent({
  name: "Steps.ShorthandText",
  setup(_, { slots }) {
    const styles = useStyles();

    return () => h("div", { class: styles.slots.text() }, slots.default?.());
  },
});

const ShorthandControl = defineComponent({
  name: "Steps.ShorthandControl",
  props: {
    classNames: {
      default: undefined,
      type: Object as PropType<StepsProps["classNames"]>,
    },
  },
  setup(props) {
    const { m } = useLocale();
    const styles = useStepsStyles();

    return () => {
      const classNames = props.classNames;

      return h(
        "div",
        { class: styles.slots.control({ class: classNames?.control }) },
        [
          h(
            NextTrigger,
            { asChild: true, class: classNames?.nextTrigger },
            () => h(Button, null, () => [m("steps.next"), h(PhCaretRight)]),
          ),
          h(
            PrevTrigger,
            { asChild: true, class: classNames?.prevTrigger },
            () =>
              h(Button, { variant: "outline" }, () => [
                h(PhCaretLeft),
                m("steps.previous"),
              ]),
          ),
        ],
      );
    };
  },
});

export interface StepsProps extends StepsRootProps, StepsContract {
  /** Content shown once every step is complete; also the `completed` slot. */
  completedContent?: StepsItemContent;
  /** Steps to render; `count` is derived from the list length. */
  items: StepsPresetItem[];
  /**
   * Whether to render the back / next buttons.
   *
   * @defaultValue true
   */
  showControls?: boolean;
}

export const StepsShorthand = defineComponent({
  inheritAttrs: false,
  name: "Steps",
  props: {
    classNames: {
      default: undefined,
      type: Object as PropType<StepsProps["classNames"]>,
    },
    completedContent: {
      default: undefined,
      type: [String, Number, Object, Array, Function] as PropType<
        StepsProps["completedContent"]
      >,
    },
    items: { required: true, type: Array as PropType<StepsPresetItem[]> },
    showControls: { default: true, type: Boolean },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const classNames = props.classNames;
      const items = props.items;
      const completed =
        slots.completed ??
        (props.completedContent === undefined
          ? undefined
          : () => renderContent(props.completedContent));

      return h(Root as ArkPart, { ...attrs, count: items.length }, () => [
        h(List, { class: classNames?.list }, () =>
          items.map((item, index) =>
            h(Item as ArkPart, { index, key: item.value ?? index }, () => [
              h(Trigger, null, () => [
                h(ShorthandIndicator, null, () =>
                  item.icon === undefined
                    ? String(index + 1)
                    : renderContent(item.icon),
                ),
                item.title !== undefined || item.description !== undefined
                  ? h(ShorthandText, null, () => [
                      item.title === undefined
                        ? null
                        : h(Title, null, () => renderContent(item.title)),
                      item.description === undefined
                        ? null
                        : h(Description, null, () =>
                            renderContent(item.description),
                          ),
                    ])
                  : null,
              ]),
              h(Separator),
            ]),
          ),
        ),
        ...items.map((item, index) =>
          item.content === undefined
            ? null
            : h(
                Content as ArkPart,
                {
                  class: classNames?.content,
                  index,
                  key: item.value ?? index,
                },
                () => renderContent(item.content),
              ),
        ),
        completed
          ? h(
              CompletedContent,
              { class: classNames?.completedContent },
              completed,
            )
          : null,
        props.showControls ? h(ShorthandControl, { classNames }) : null,
      ]);
    };
  },
});
// #endregion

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

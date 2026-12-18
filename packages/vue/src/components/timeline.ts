import type {
  TimelinePresetItem as BaseTimelinePresetItem,
  TimelineRootContract,
  TimelineContract,
} from "@pisagor/contracts";
import { timelineItemRecipe, timelineRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../internal";

// #region Slot recipe context
const { withContext, withProvider } = createSlotContext({
  name: "Timeline",
  recipe: timelineItemRecipe,
});
// #endregion

// #region Types
export interface TimelinePresetItem extends Omit<
  BaseTimelinePresetItem,
  "title" | "description" | "indicator"
> {
  /** Stable key for the item when title is not a string. */
  id?: string;
  title: VNodeChild;
  description?: VNodeChild;
  indicator?: VNodeChild;
}

export interface TimelineRootProps extends Omit<TimelineRootContract, "items"> {
  class?: unknown;
}

export interface TimelineItemProps {
  class?: unknown;
}
// #endregion

// #region Parts
const Root = defineComponent({
  inheritAttrs: false,
  name: "Root",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    orientation: {
      default: "vertical",
      type: String as PropType<TimelineProps["orientation"]>,
    },
    recipe: {
      default: timelineRecipe,
      type: Function as PropType<typeof timelineRecipe>,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        "ol",
        {
          ...attrs,
          class: props.recipe({
            class: props.class,
            orientation: props.orientation,
          }),
          "data-orientation": props.orientation,
          "data-part": "root",
          "data-scope": "timeline",
        },
        slots.default?.(),
      );
  },
});

const Item = withProvider("li", {
  name: "Item",
  slot: "item",
});

const Indicator = withContext("div", { name: "Indicator" });

const Separator = withContext("div", {
  defaultProps: {
    "aria-hidden": "true",
  },
  name: "Separator",
});

const Content = withContext("div", { name: "Content" });

const Title = withContext("div", { name: "Title" });

const Description = withContext("div", { name: "Description" });

export interface TimelineProps
  extends
    TimelineRootProps,
    Omit<TimelineRootContract, "items">,
    TimelineContract {
  class?: unknown;
  items?: TimelinePresetItem[];
}

export const TimelineShorthand = defineComponent({
  inheritAttrs: false,
  name: "TimelineShorthand",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    items: {
      default: undefined,
      type: Array as PropType<TimelinePresetItem[]>,
    },
    orientation: {
      default: "vertical",
      type: String as PropType<TimelineProps["orientation"]>,
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(
        Root,
        {
          ...attrs,
          class: props.class,
          orientation: props.orientation,
        },
        () =>
          (props.items ?? []).map((item, index) => {
            const titleKey =
              item.id ??
              ((typeof item.title === "string" || typeof item.title === "number"
                ? String(item.title)
                : `timeline-item-${index}`) as string);

            return h(Item, { key: titleKey }, () => [
              h(Separator),
              h(Indicator, null, () => item.indicator),
              h(Content, null, () => [
                h(Title, null, () => item.title),
                item.description
                  ? h(Description, null, () => item.description)
                  : null,
              ]),
            ]);
          }),
      );
  },
});
// #endregion

export const Timeline = Object.assign(TimelineShorthand, {
  Content,
  Description,
  Indicator,
  Item,
  Root,
  Separator,
  Title,
});

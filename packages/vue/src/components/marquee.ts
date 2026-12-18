import { Marquee as MarqueePrimitive } from "@ark-ui/vue";
import type { MarqueeContract } from "@pisagor/contracts";
import { marqueeRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Marquee",
  recipe: marqueeRecipe,
});
// #endregion

// #region Types
export interface MarqueeRootProps {
  /** @defaultValue "horizontal" */
  orientation?: "horizontal" | "vertical";
  /** @defaultValue "calc(var(--spacing) * 4)" */
  spacing?: string;
  /** @defaultValue 50 */
  speed?: number;
}
const RootBase = withProvider(MarqueePrimitive.Root, { name: "Root" });

/** Root; maps `orientation` to the Ark `side` and sets spacing / speed defaults. */
const Root = defineComponent({
  inheritAttrs: false,
  name: "Marquee.Root",
  props: {
    orientation: {
      default: "horizontal",
      type: String as PropType<"horizontal" | "vertical">,
    },
    spacing: { default: "calc(var(--spacing) * 4)", type: String },
    speed: { default: 50, type: Number },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const horizontal = props.orientation !== "vertical";

      return h(
        RootBase,
        {
          ...attrs,
          "data-orientation": horizontal ? "horizontal" : "vertical",
          side: horizontal ? "start" : "bottom",
          spacing: props.spacing,
          speed: props.speed,
        },
        slots,
      );
    };
  },
});

const Viewport = withContext(MarqueePrimitive.Viewport, {
  name: "Viewport",
});

const Content = withContext(MarqueePrimitive.Content, {
  name: "Content",
});

const Item = withContext(MarqueePrimitive.Item, {
  name: "Item",
});

const Edge = withContext(MarqueePrimitive.Edge, {
  name: "Edge",
});
// #endregion

// #region Shorthand
export interface MarqueeProps extends MarqueeRootProps, MarqueeContract {
  class?: ClassValue;
  items?: VNodeChild[];
  /**
   * Whether to show the fading edges.
   *
   * @defaultValue true
   */
  showEdges?: boolean;
}

const MarqueeShorthand = defineComponent({
  inheritAttrs: false,
  name: "Marquee",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    classNames: {
      default: undefined,
      type: Object as PropType<MarqueeProps["classNames"]>,
    },
    items: { default: undefined, type: Array as PropType<VNodeChild[]> },
    orientation: {
      default: "horizontal",
      type: String as PropType<"horizontal" | "vertical">,
    },
    showEdges: { default: true, type: Boolean },
  },
  setup(props, { attrs }) {
    return () => {
      const horizontal = props.orientation !== "vertical";

      return h(
        Root,
        { ...attrs, class: props.class, orientation: props.orientation },
        () => [
          h(Viewport, { class: props.classNames?.viewport }, () =>
            h(Content, { class: props.classNames?.content }, () =>
              props.items?.map((item, index) =>
                h(
                  Item,
                  { class: props.classNames?.item, key: index },
                  () => item,
                ),
              ),
            ),
          ),
          props.showEdges
            ? [
                h(Edge, {
                  class: props.classNames?.edge,
                  key: "start",
                  side: horizontal ? "start" : "top",
                }),
                h(Edge, {
                  class: props.classNames?.edge,
                  key: "end",
                  side: horizontal ? "end" : "bottom",
                }),
              ]
            : null,
        ],
      );
    };
  },
});
// #endregion

export type {
  MarqueeContentProps,
  MarqueeEdgeProps,
  MarqueeItemProps,
  MarqueeViewportProps,
} from "@ark-ui/vue";

export const Marquee = Object.assign(MarqueeShorthand, {
  Content,
  Edge,
  Item,
  Root,
  Viewport,
});

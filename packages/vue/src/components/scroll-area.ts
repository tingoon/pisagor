import { ScrollArea as ScrollAreaPrimitive } from "@ark-ui/vue";
import type {
  ScrollAreaContract,
  ScrollAreaRootContract,
} from "@pisagor/contracts";
import { scrollAreaRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "ScrollArea",
  recipe: scrollAreaRecipe,
});
const Root = withProvider<ScrollAreaRootContract>(ScrollAreaPrimitive.Root, {
  name: "Root",
});

const Scrollbar = withContext(ScrollAreaPrimitive.Scrollbar, {
  name: "Scrollbar",
});

const Thumb = withContext(ScrollAreaPrimitive.Thumb, {
  name: "Thumb",
});

const Viewport = withContext(ScrollAreaPrimitive.Viewport, {
  name: "Viewport",
});

const Content = withContext(ScrollAreaPrimitive.Content, {
  name: "Content",
});

const Corner = withContext(ScrollAreaPrimitive.Corner, {
  name: "Corner",
});
// #endregion

// #region Shorthand
export interface ScrollAreaProps
  extends ScrollAreaRootContract, ScrollAreaContract {
  class?: unknown;
  scrollFade?: boolean;
  scrollbarProps?: Record<string, unknown>;
  thumbProps?: Record<string, unknown>;
  viewportProps?: Record<string, unknown>;
}

const ScrollAreaShorthand = defineComponent({
  inheritAttrs: false,
  name: "ScrollArea",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    classNames: {
      default: undefined,
      type: Object as PropType<ScrollAreaProps["classNames"]>,
    },
    scrollbarProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
    scrollFade: { default: undefined, type: Boolean },
    thumbProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
    viewportProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        Root,
        { ...attrs, class: props.class, scrollFade: props.scrollFade },
        () => {
          const children: VNodeChild[] = [
            h(
              Viewport,
              { ...props.viewportProps, class: props.classNames?.viewport },
              () => h(Content, { class: props.classNames?.content }, slots),
            ),
          ];

          for (const orientation of ["vertical", "horizontal"] as const) {
            children.push(
              h(
                Scrollbar,
                {
                  ...props.scrollbarProps,
                  class: props.classNames?.scrollbar,
                  orientation,
                },
                () =>
                  h(Thumb, {
                    ...props.thumbProps,
                    class: props.classNames?.thumb,
                  }),
              ),
            );
          }

          children.push(h(Corner, { class: props.classNames?.corner }));

          return children;
        },
      );
  },
});
// #endregion

export type {
  ScrollAreaContentProps,
  ScrollAreaCornerProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
} from "@ark-ui/vue";

export const ScrollArea = Object.assign(ScrollAreaShorthand, {
  Content,
  Corner,
  Root,
  Scrollbar,
  Thumb,
  Viewport,
});

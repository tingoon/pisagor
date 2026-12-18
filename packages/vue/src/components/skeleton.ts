import type { SkeletonRootContract } from "@pisagor/contracts";
import { skeletonRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType } from "vue";
import type { ClassValue } from "../internal";

// #region Types
export interface SkeletonTextProps {
  class?: unknown;
  lines?: number;
}

export interface SkeletonProps extends SkeletonRootContract {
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
    recipe: {
      default: skeletonRecipe,
      type: Function as PropType<typeof skeletonRecipe>,
    },
    size: {
      default: "md",
      type: String as PropType<"sm" | "md" | "lg">,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const variantSlots = props.recipe({ size: props.size });

      return h(
        "div",
        {
          ...attrs,
          class: variantSlots.base({ class: props.class }),
          "data-part": "root",
          "data-scope": "skeleton",
        },
        slots,
      );
    };
  },
});

export const Circle = defineComponent({
  inheritAttrs: false,
  name: "Circle",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    recipe: {
      default: skeletonRecipe,
      type: Function as PropType<typeof skeletonRecipe>,
    },
    size: {
      default: "md",
      type: String as PropType<"sm" | "md" | "lg">,
    },
  },
  setup(props, { attrs }) {
    return () => {
      const variantSlots = props.recipe({ size: props.size });

      return h("div", {
        ...attrs,
        class: variantSlots.circle({ class: props.class }),
        "data-part": "circle",
        "data-scope": "skeleton",
      });
    };
  },
});

const Text = defineComponent({
  inheritAttrs: false,
  name: "Text",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    lines: { default: 2, type: Number },
    recipe: {
      default: skeletonRecipe,
      type: Function as PropType<typeof skeletonRecipe>,
    },
    size: {
      default: "md",
      type: String as PropType<"sm" | "md" | "lg">,
    },
  },
  setup(props, { attrs }) {
    return () => {
      const variantSlots = props.recipe({ size: props.size });

      return h(
        "div",
        {
          ...attrs,
          class: variantSlots.text({ class: props.class }),
          "data-part": "text",
          "data-scope": "skeleton",
        },
        () =>
          Array.from({ length: props.lines }).map((_, index) =>
            h("div", {
              class: variantSlots.line(),
              key: `skeleton-text-${index}`,
            }),
          ),
      );
    };
  },
});
// #endregion

export const Skeleton = Object.assign(Root, {
  Circle,
  Text,
});

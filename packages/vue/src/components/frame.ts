import type { FrameRootContract } from "@pisagor/contracts";
import { frameRecipe } from "@pisagor/recipes";
import { computed, defineComponent, h, type PropType } from "vue";
import { type ClassValue, createSlotContext } from "../internal";
import {
  provideSurfaceContext,
  type SurfaceVariant,
  useSurface,
} from "./surface";

// #region Slot recipe context
const {
  provideStyles: provideFrameStyles,
  useStyles,
  withContext,
} = createSlotContext({
  name: "Frame",
  recipe: frameRecipe,
});
// #endregion

// #region Types
export interface FrameRootProps extends FrameRootContract {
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
      default: frameRecipe,
      type: Function as PropType<typeof frameRecipe>,
    },
    size: {
      default: "md",
      type: String as PropType<"sm" | "md" | "lg">,
    },
  },
  setup(props, { attrs, slots }) {
    const recipeSlots = computed(() => props.recipe({ size: props.size }));

    provideFrameStyles({
      get slots() {
        return recipeSlots.value;
      },
      variants: {},
    });

    const parent = useSurface();

    provideSurfaceContext(
      computed(() => ({
        depth: parent ? parent.depth + 1 : 0,
        variant: "secondary" as SurfaceVariant,
      })),
    );

    return () => {
      const variantSlots = recipeSlots.value;

      return h(
        "div",
        {
          ...attrs,
          class: variantSlots.base({ class: props.class }),
          "data-part": "root",
          "data-scope": "frame",
        },
        slots.default?.(),
      );
    };
  },
});

const Panel = defineComponent({
  inheritAttrs: false,
  name: "Panel",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useStyles();

    const parent = useSurface();

    provideSurfaceContext(
      computed(() => ({
        depth: parent ? parent.depth + 1 : 0,
        variant: "default" as SurfaceVariant,
      })),
    );

    return () => {
      const variantSlots = styles.slots;

      return h(
        "div",
        {
          ...attrs,
          class: variantSlots.panel({ class: props.class }),
          "data-part": "panel",
          "data-scope": "frame",
        },
        slots.default?.(),
      );
    };
  },
});

const Title = withContext("div", {
  name: "Title",
  part: "panel-title",
  slot: "title",
});

const Description = withContext("div", {
  name: "Description",
  part: "panel-description",
  slot: "description",
});

const Header = withContext("header", {
  name: "Header",
  part: "panel-header",
  slot: "header",
});

const Footer = withContext("footer", {
  name: "Footer",
  part: "panel-footer",
  slot: "footer",
});
// #endregion

export const Frame = Object.assign(Root, {
  Description,
  Footer,
  Header,
  Panel,
  Title,
});

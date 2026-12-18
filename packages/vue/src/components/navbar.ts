import { type NavbarRecipeSlot, navbarRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { defineComponent, h, type PropType } from "vue";
import {
  type ClassValue,
  type VariantClassNames,
  createSlotContext,
} from "../internal";
import { useLocale } from "./provider/context";

// #region Slot recipe context
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "Navbar",
  recipe: navbarRecipe,
});
// #endregion

// #region Types
export interface NavbarRootProps {
  class?: unknown;
}

export type NavbarProps = NavbarRootProps;
// #endregion

// #region Parts
const Root = withProvider("header", {
  name: "Root",
});

const Brand = withContext("div", {
  name: "Brand",
});

const Content = withContext("div", {
  name: "Content",
});

const Nav = defineComponent({
  inheritAttrs: false,
  name: "Nav",
  props: {
    ariaLabel: { default: undefined, type: String },
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    classNames: {
      default: undefined,
      type: Object as PropType<VariantClassNames<NavbarRecipeSlot>>,
    },
  },
  setup(props, { attrs, slots }) {
    const { m } = useLocale();
    const styles = useStyles();

    return () => {
      const slots$ = styles.slots;

      return h(
        "nav",
        {
          ...attrs,
          "aria-label": m("navbar.label", props.ariaLabel),
          class: slots$.nav({
            class: cn(props.class, attrs.class, props.classNames?.nav),
          }),
          "data-part": "nav",
          "data-scope": "navbar",
        },
        slots,
      );
    };
  },
});

const Actions = withContext("div", {
  name: "Actions",
});
// #endregion

export const Navbar = Object.assign(Root, {
  Actions,
  Brand,
  Content,
  Nav,
  Root,
});

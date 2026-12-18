import { ark } from "@ark-ui/vue";
import { skipNavRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { defineComponent, h, type PropType } from "vue";
import type { ClassValue } from "../internal";
import { useLocale } from "./provider/context";

// #region Types
export interface SkipNavLinkProps {
  class?: unknown;
}

export interface SkipNavContentProps {
  /**
   * The id that Link links to.
   *
   * @remarks
   *   Must match the `id` passed to the paired `Link`.
   * @defaultValue "skip-nav-content"
   */
  id?: string;
  class?: unknown;
}
// #endregion

type ArkPart = Parameters<typeof h>[0];

const SKIP_NAV_ID = "skip-nav-content";

// #region Parts
export const Link = defineComponent({
  inheritAttrs: false,
  name: "Link",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    id: { default: SKIP_NAV_ID, type: String },
    recipe: {
      default: skipNavRecipe,
      type: Function as PropType<typeof skipNavRecipe>,
    },
  },
  setup(props, { attrs, slots }) {
    const { m } = useLocale();
    const variantSlots = props.recipe();

    return () =>
      h(
        ark.a as ArkPart,
        {
          ...attrs,
          class: cn(variantSlots.link(), props.class, attrs.class),
          "data-part": "link",
          "data-scope": "skip-nav",
          href: `#${props.id}`,
        },
        slots.default ?? (() => m("skipNav.label")),
      );
  },
});

const Content = defineComponent({
  inheritAttrs: false,
  name: "Content",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    id: { default: SKIP_NAV_ID, type: String },
    recipe: {
      default: skipNavRecipe,
      type: Function as PropType<typeof skipNavRecipe>,
    },
  },
  setup(props, { attrs, slots }) {
    const variantSlots = props.recipe();

    return () =>
      h(
        "div",
        {
          ...attrs,
          class: cn(variantSlots.content(), props.class, attrs.class),
          "data-part": "content",
          "data-scope": "skip-nav",
          id: props.id,
          tabIndex: -1,
        },
        slots,
      );
  },
});
// #endregion

export const SkipNav = {
  Content,
  Link,
};

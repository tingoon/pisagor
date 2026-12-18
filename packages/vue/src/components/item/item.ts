import { ark } from "@ark-ui/vue";
import type { ItemRootContract } from "@pisagor/contracts";
import { type ItemVariantProps, itemRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { computed, defineComponent, h, type PropType, unref } from "vue";
import { type ClassValue, createSlotContext } from "../../internal";
import { useItemGroupContextRef } from "./item-group.context";

type ArkPart = Parameters<typeof h>[0];

// #region Anatomy
const {
  provideStyles: provideItemStyles,
  useStyles,
  withContext,
} = createSlotContext({
  name: "Item",
  recipe: itemRecipe,
});
// #endregion

// #region Types
export interface ItemProps extends ItemRootContract {
  class?: unknown;
}

export interface ItemMediaProps extends ItemVariantProps {
  class?: unknown;
}

export interface ItemHeaderProps {
  class?: unknown;
}
export const Root = defineComponent({
  inheritAttrs: false,
  name: "Item",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    recipe: {
      default: itemRecipe,
      type: Function as PropType<typeof itemRecipe>,
    },
    size: {
      default: undefined,
      type: String as PropType<"sm" | "md" | "lg">,
    },
    variant: {
      default: undefined,
      type: String as PropType<ItemVariantProps["variant"]>,
    },
  },
  setup(props, { attrs, slots }) {
    const groupRef = useItemGroupContextRef();
    const variants = computed(() => {
      const group = groupRef === undefined ? undefined : unref(groupRef);

      return {
        ...itemRecipe.defaultVariants,
        ...props.recipe.defaultVariants,
        variant: props.variant ?? group?.variant ?? "default",
        ...(props.size ? { size: props.size } : {}),
      };
    });
    const itemSlots = computed(() => props.recipe(variants.value));

    provideItemStyles({
      get slots() {
        return itemSlots.value;
      },
      get variants() {
        return variants.value;
      },
    });

    return () =>
      h(
        ark.div as ArkPart,
        {
          ...attrs,
          class: itemSlots.value.base({ class: cn(props.class) }),
          "data-part": "root",
          "data-scope": "item",
          "data-variant": variants.value.variant,
        },
        slots.default?.(),
      );
  },
});

export const Media = defineComponent({
  inheritAttrs: false,
  name: "Item.Media",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    variant: {
      default: "default",
      type: String as PropType<ItemVariantProps["variant"]>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useStyles();

    return () =>
      h(
        "div",
        {
          ...attrs,
          class: styles.slots.media({
            class: cn(props.class),
            variant: props.variant,
          }),
          "data-part": "media",
          "data-scope": "item",
          "data-variant": props.variant,
        },
        slots.default?.(),
      );
  },
});

export const Content = withContext("div", { name: "Content" });

export const Title = withContext("div", { name: "Title" });

export const Description = withContext("p", { name: "Description" });

export const Actions = withContext("div", { name: "Actions" });

export const Header = withContext("div", { name: "Header" });

export const Footer = withContext("div", { name: "Footer" });
// #endregion

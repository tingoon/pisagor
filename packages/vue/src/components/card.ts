import { ark, type HTMLArkProps } from "@ark-ui/vue";
import type { CardRootContract } from "@pisagor/contracts";
import { type CardVariantProps, cardRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType } from "vue";
import { type ClassValue, createSlotContext } from "../internal";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "Card",
  recipe: cardRecipe,
});
// #endregion

// #region Types
export type CardMediaVariant = NonNullable<CardVariantProps["variant"]>;

export interface CardRootProps extends CardRootContract {
  class?: unknown;
}

export type CardHeaderProps = HTMLArkProps<"div">;

export type CardProps = CardRootProps;
const Root = withProvider<CardRootContract>(ark.div, {
  name: "Root",
});

const Media = defineComponent({
  inheritAttrs: false,
  name: "Card.Media",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    variant: {
      default: "default",
      type: String as PropType<CardVariantProps["variant"]>,
    },
  },
  setup(props, { attrs, slots }) {
    const { slots: styleSlots } = useStyles();

    return () =>
      h(
        "div",
        {
          ...attrs,
          class: styleSlots.media({
            class: props.class,
            variant: props.variant,
          }),
          "data-part": "media",
          "data-scope": "card",
          "data-variant": props.variant,
        },
        slots,
      );
  },
});

const Header = withContext("div", { name: "Header" });

const Title = withContext(ark.h3, { name: "Title" });

const Description = withContext("p", { name: "Description" });

const Action = withContext("div", { name: "Action" });

const Content = withContext("div", { name: "Content" });

const Footer = withContext("div", { name: "Footer" });
// #endregion

export const Card = Object.assign(Root, {
  Action,
  Content,
  Description,
  Footer,
  Header,
  Media,
  Title,
});

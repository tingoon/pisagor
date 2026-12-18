import { ark, type HTMLArkProps } from "@ark-ui/solid";
import type { CardRootContract } from "@pisagor/contracts";
import { type CardVariantProps, cardRecipe } from "@pisagor/recipes";
import type { ComponentProps, JSX } from "solid-js";
import { splitProps } from "solid-js";
import { createSlotContext } from "../internal";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "Card",
  recipe: cardRecipe,
});
// #endregion

// #region Types
export type CardFooterProps = ComponentProps<"div">;
export type CardContentProps = ComponentProps<"div">;
export type CardActionProps = ComponentProps<"div">;
export type CardDescriptionProps = ComponentProps<"p">;
export type CardRootProps = HTMLArkProps<"div"> & CardRootContract;

export type CardMediaProps = ComponentProps<"div"> & CardVariantProps;

export type CardHeaderProps = HTMLArkProps<"div">;

export type CardTitleProps = HTMLArkProps<"h3">;
export type CardProps = CardRootProps;
const Root = withProvider<CardRootProps>(ark.div, { name: "Root" });

/** Part-level `variant` stays on Media (not lifted to Root). */
function Media(props: CardMediaProps): JSX.Element {
  const [local, rest] = splitProps(props, ["variant", "class"]);
  const styles = useStyles();
  const variant = () => local.variant ?? "default";

  return (
    <div
      {...rest}
      class={styles.slots.media({ class: local.class, variant: variant() })}
      data-card-media=""
      data-variant={variant()}
    />
  );
}

const Title = withContext<CardTitleProps>(ark.h3, {
  name: "Title",
});

const Description = withContext<CardDescriptionProps>("p", {
  name: "Description",
});

const Action = withContext<CardActionProps>("div", {
  name: "Action",
});

const Content = withContext<CardContentProps>("div", {
  name: "Content",
});

const Footer = withContext<CardFooterProps>("div", {
  name: "Footer",
});

const Header = withContext<CardHeaderProps>(ark.div, {
  name: "Header",
});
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

import { type CardVariantProps, cardRecipe } from "@pisagor/recipes";
import type { ComponentProps, ComponentPropsWithRef } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "Card",
  recipe: cardRecipe,
});

const Root = withProvider("div", "root");

function Media({
  variant = "default",
  className,
  ...rest
}: ComponentPropsWithRef<"div"> & CardVariantProps) {
  const slots = useSlots();

  return (
    <div
      {...rest}
      className={slots.media({ className, variant })}
      data-card-media=""
      data-variant={variant}
    />
  );
}

const Header = withContext("div", "header");

const Title = withContext("h3", "title");

const Description = withContext("p", "description");

const Action = withContext("div", "action");

const Content = withContext("div", "content");

const Footer = withContext("div", "footer");
// #endregion

Media.displayName = "Card.Media";
Header.displayName = "Card.Header";

export const Card = Object.assign(Root, {
  Action,
  Content,
  Description,
  Footer,
  Header,
  Media,
  Title,
});

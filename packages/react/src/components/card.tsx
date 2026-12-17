import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import type { CardContract, CardRootContract } from "@pisagor/contracts";
import { type CardVariantProps, cardRecipe } from "@pisagor/recipes";
import type { ComponentProps, ComponentPropsWithRef } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "Card",
  recipe: cardRecipe,
});
// #endregion

// #region Types
export type CardRootProps = HTMLArkProps<"div"> & CardRootContract;
export type CardTitleProps = HTMLArkProps<"h3">;
export type CardDescriptionProps = ComponentProps<"p">;
export type CardActionProps = ComponentProps<"div">;
export type CardContentProps = ComponentProps<"div">;
export type CardFooterProps = ComponentProps<"div">;
export type CardMediaProps = ComponentPropsWithRef<"div"> & CardVariantProps;
export type CardHeaderProps = ComponentPropsWithRef<"div">;
export type CardProps = CardRootProps & CardContract;
// #endregion

// #region Anatomy
export const CardRoot = withProvider(ark.div, "root");

export function CardMedia({
  variant = "default",
  className,
  ...rest
}: CardMediaProps) {
  const slots = useSlots();

  return (
    <div
      {...rest}
      className={slots.media({ className, variant })}
      data-part="media"
      data-scope="card"
      data-variant={variant}
    />
  );
}

export const CardHeader = withContext("div", "header");

export const CardTitle = withContext(ark.h3, "title");

export const CardDescription = withContext("p", "description");

export const CardAction = withContext("div", "action");

export const CardContent = withContext("div", "content");

export const CardFooter = withContext("div", "footer");
// #endregion

CardMedia.displayName = "Card.Media";
CardHeader.displayName = "Card.Header";

export const Card = Object.assign(CardRoot, {
  Action: CardAction,
  Content: CardContent,
  Description: CardDescription,
  Footer: CardFooter,
  Header: CardHeader,
  Media: CardMedia,
  Title: CardTitle,
});

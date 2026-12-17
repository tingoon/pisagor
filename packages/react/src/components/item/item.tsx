import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import type { ItemRootContract } from "@pisagor/contracts";
import { type ItemVariantProps, itemRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../../internal";
import { useItemGroup } from "./item-group.context";

// #region Context
const {
  Context: ItemStylesContext,
  useSlots,
  withContext,
} = createSlotContext({
  name: "Item",
  recipe: itemRecipe,
});
// #endregion

// #region Anatomy
export function ItemRoot({
  size: sizeProp,
  variant: variantProp,
  children,
  recipe = itemRecipe,
  className,
  ...rest
}: HTMLArkProps<"div"> & ItemRootContract) {
  const group = useItemGroup();
  const variant = variantProp ?? group?.variant ?? "default";
  const resolved = {
    ...itemRecipe.defaultVariants,
    ...recipe.defaultVariants,
    ...(sizeProp ? { size: sizeProp } : {}),
    variant,
  };
  const slots = recipe(resolved);

  return (
    <ItemStylesContext value={{ slots, variants: resolved as never }}>
      <ark.div
        {...rest}
        className={slots.root({ className })}
        data-part="root"
        data-scope="item"
        data-variant={variant}
      >
        {children}
      </ark.div>
    </ItemStylesContext>
  );
}

export function ItemMedia({
  variant = "default",
  children,
  className,
  ...rest
}: ComponentProps<"div"> & ItemVariantProps) {
  const slots = useSlots();

  return (
    <div
      {...rest}
      className={slots.media({ className, variant })}
      data-part="media"
      data-scope="item"
      data-variant={variant}
    >
      {children}
    </div>
  );
}

export const ItemContent = withContext("div", "content");

export const ItemTitle = withContext("div", "title");

export const ItemDescription = withContext("p", "description");

export const ItemActions = withContext("div", "actions");

export const ItemHeader = withContext("div", "header");

export const ItemFooter = withContext("div", "footer");
// #endregion

// #region Types
export type ItemProps = ComponentProps<typeof ItemRoot>;
export type ItemMediaProps = ComponentProps<typeof ItemMedia>;
export type ItemHeaderProps = ComponentProps<typeof ItemHeader>;
export type ItemContentProps = ComponentProps<typeof ItemContent>;
export type ItemTitleProps = ComponentProps<typeof ItemTitle>;
export type ItemDescriptionProps = ComponentProps<typeof ItemDescription>;
export type ItemActionsProps = ComponentProps<typeof ItemActions>;
export type ItemFooterProps = ComponentProps<typeof ItemFooter>;
// #endregion

ItemRoot.displayName = "Item";
ItemMedia.displayName = "Item.Media";

import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import type { ItemRootContract } from "@pisagor/contracts";
import { type ItemVariantProps, itemRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../../utils";
import { ItemGroup, ItemSeparator } from "./item-group";
import { useItemGroup } from "./item-group.context";

// #region Anatomy
const {
  Context: ItemStylesContext,
  useSlots,
  withContext,
} = createSlotContext({
  name: "Item",
  recipe: itemRecipe,
});

function Root({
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
        data-item-root=""
        data-variant={variant}
      >
        {children}
      </ark.div>
    </ItemStylesContext>
  );
}

function Media({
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
      data-item-media=""
      data-variant={variant}
    >
      {children}
    </div>
  );
}

const Content = withContext("div", "content");

const Title = withContext("div", "title");

const Description = withContext("p", "description");

const Actions = withContext("div", "actions");

const Header = withContext("div", "header");

const Footer = withContext("div", "footer");
// #endregion

Root.displayName = "Item";
Media.displayName = "Item.Media";

export const Item = Object.assign(Root, {
  Actions,
  Content,
  Description,
  Footer,
  Group: ItemGroup,
  Header,
  Media,
  Separator: ItemSeparator,
  Title,
});

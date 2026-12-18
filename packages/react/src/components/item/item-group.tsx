import type { ItemRootContract } from "@pisagor/contracts";
import { itemRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef } from "react";

import { Separator, type SeparatorProps } from "../separator";
import { ItemGroupContext } from "./item-group.context";

export type ItemGroupProps = ComponentPropsWithRef<"div"> &
  ItemRootContract & {
    recipe?: typeof itemRecipe;
  };

export type ItemSeparatorProps = Omit<SeparatorProps, "recipe"> &
  ItemRootContract;

// #region Anatomy
/** @internal Composed onto `Item.Group`. */
export function ItemGroup({
  variant = "default",
  children,
  recipe = itemRecipe,
  className,
  ...rest
}: ItemGroupProps) {
  const slots = recipe();

  return (
    <ItemGroupContext value={{ variant }}>
      <div
        {...rest}
        className={slots.group({ className })}
        data-item-group=""
        data-variant={variant}
      >
        {children}
      </div>
    </ItemGroupContext>
  );
}

/** @internal Composed onto `Item.Separator`. */
export function ItemSeparator({
  recipe = itemRecipe,
  className,
  ...rest
}: ItemSeparatorProps) {
  const slots = recipe();

  return (
    <Separator
      {...rest}
      className={slots.separator({ className })}
      data-item-separator=""
      orientation="horizontal"
    />
  );
}
// #endregion

// #region Display Names
ItemGroup.displayName = "Item.Group";
ItemSeparator.displayName = "Item.Separator";
// #endregion

import type { ItemRootContract } from "@pisagor/contracts";
import { itemRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef } from "react";

import { Separator, type SeparatorProps } from "../separator";
import { ItemGroupContext } from "./item-group.context";

// #region Types
export type ItemGroupProps = ComponentPropsWithRef<"div"> & ItemRootContract;

export type ItemSeparatorProps = Omit<SeparatorProps, "recipe"> &
  ItemRootContract;
// #endregion

// #region Anatomy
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
        data-part="group"
        data-scope="item"
        data-variant={variant}
      >
        {children}
      </div>
    </ItemGroupContext>
  );
}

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
      data-part="separator"
      data-scope="item"
      orientation="horizontal"
    />
  );
}
// #endregion

// #region Display Names
ItemGroup.displayName = "Item.Group";
ItemSeparator.displayName = "Item.Separator";
// #endregion

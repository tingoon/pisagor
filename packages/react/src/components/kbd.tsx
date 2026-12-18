import type { KbdGroupRootContract, KbdRootContract } from "@pisagor/contracts";
import { kbdGroupRecipe, kbdRecipe } from "@pisagor/recipes";
import type { ComponentProps, ComponentPropsWithRef } from "react";

export type KbdProps = ComponentProps<"kbd"> &
  KbdRootContract & {
    recipe?: typeof kbdRecipe;
  };

export type KbdGroupProps = ComponentPropsWithRef<"div"> & KbdGroupRootContract;

// #region Anatomy
function Root({
  size = "md",
  variant = "default",
  recipe = kbdRecipe,
  className,
  ...rest
}: KbdProps) {
  return (
    <kbd
      {...rest}
      className={recipe({ className, size, variant })}
      data-kbd-root=""
    />
  );
}

function Group({ recipe = kbdGroupRecipe, className, ...rest }: KbdGroupProps) {
  return <div {...rest} className={recipe({ className })} data-kbd-group="" />;
}
// #endregion

// #region Display Names
Root.displayName = "Kbd";
Group.displayName = "Kbd.Group";
// #endregion

export const Kbd = Object.assign(Root, {
  Group,
});

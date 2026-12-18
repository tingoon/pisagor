import type { StatusRootContract } from "@pisagor/contracts";
import { statusRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";

export type StatusProps = ComponentProps<"span"> &
  StatusRootContract & {
    recipe?: typeof statusRecipe;
  };

// #region Component
export function Status({
  size,
  variant,
  recipe = statusRecipe,
  className,
  ...rest
}: StatusProps) {
  return (
    <span
      {...rest}
      className={recipe({ className, size, variant })}
      data-status-indicator=""
      data-size={size}
    />
  );
}
// #endregion

import type { BadgeRootContract } from "@pisagor/contracts";
import { badgeRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";

export type BadgeProps = ComponentProps<"span"> & BadgeRootContract;

// #region Component
export function Badge({
  pill = false,
  size = "md",
  variant = "default",
  recipe = badgeRecipe,
  className,
  ...rest
}: BadgeProps) {
  return (
    <span
      {...rest}
      className={recipe({ className, pill, size, variant })}
      data-badge-root=""
      data-size={size}
      data-variant={variant}
    />
  );
}
// #endregion

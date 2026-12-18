import type { VisuallyHiddenRootContract } from "@pisagor/contracts";
import { visuallyHiddenRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";

export type VisuallyHiddenProps = ComponentProps<"span"> &
  VisuallyHiddenRootContract;
// #region Component
/** Hides content visually while keeping it available to assistive technology. */
export function VisuallyHidden({
  recipe = visuallyHiddenRecipe,
  className,
  ...rest
}: VisuallyHiddenProps) {
  return (
    <span
      {...rest}
      className={recipe({ className })}
      data-visually-hidden-root=""
    />
  );
}
// #endregion

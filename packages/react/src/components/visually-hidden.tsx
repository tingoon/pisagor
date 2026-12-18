import { visuallyHiddenRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";

type VisuallyHiddenProps = ComponentProps<"span">;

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

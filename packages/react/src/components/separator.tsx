import { separatorRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";

export interface SeparatorProps extends ComponentProps<"div"> {
  /**
   * Style recipe override.
   *
   * @defaultValue separatorRecipe
   */
  recipe?: typeof separatorRecipe;
  /**
   * The orientation of the separator.
   *
   * @defaultValue "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /**
   * Purely visual separator: hidden from assistive tech (`role="none"`).
   *
   * @defaultValue false
   */
  decorative?: boolean;
}

// #region Component
export function Separator({
  orientation = "horizontal",
  decorative = false,
  recipe = separatorRecipe,
  className,
  ...rest
}: SeparatorProps) {
  return (
    <div
      {...rest}
      aria-orientation={decorative ? undefined : orientation}
      className={recipe({ className })}
      data-orientation={orientation}
      data-separator-root=""
      role={decorative ? "none" : "separator"}
    />
  );
}
// #endregion

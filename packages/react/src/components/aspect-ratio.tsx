import type { AspectRatioContract } from "@pisagor/contracts";
import { aspectRatioRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";

export type AspectRatioProps = ComponentProps<"div"> &
  AspectRatioContract & {
    recipe?: typeof aspectRatioRecipe;
  };

// #region Component
export function AspectRatio({
  ratio,
  recipe = aspectRatioRecipe,
  className,
  style,
  ...rest
}: AspectRatioProps) {
  return (
    <div
      {...rest}
      className={recipe({ className })}
      data-aspect-ratio-root=""
      style={ratio === undefined ? style : { "--ratio": ratio, ...style }}
    />
  );
}
// #endregion

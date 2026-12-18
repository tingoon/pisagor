import { Highlight as ArkHighlight } from "@ark-ui/react/highlight";
import { highlightRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";

export type HighlightProps = ComponentProps<typeof ArkHighlight> & {
  recipe?: typeof highlightRecipe;
};

// #region Component
export function Highlight({
  recipe = highlightRecipe,
  className,
  ...rest
}: HighlightProps) {
  return <ArkHighlight {...rest} className={recipe({ className })} />;
}
// #endregion

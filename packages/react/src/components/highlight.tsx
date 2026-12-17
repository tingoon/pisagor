import { Highlight as ArkHighlight } from "@ark-ui/react/highlight";
import type { HighlightProps as HighlightPrimitiveProps } from "@ark-ui/react/highlight";
import type { HighlightRootContract } from "@pisagor/contracts";
import { highlightRecipe } from "@pisagor/recipes";

// #region Types
export type HighlightProps = HighlightPrimitiveProps & HighlightRootContract;
// #endregion

// #region Component
export function Highlight({
  recipe = highlightRecipe,
  className,
  ...rest
}: HighlightProps) {
  return <ArkHighlight {...rest} className={recipe({ className })} />;
}
// #endregion

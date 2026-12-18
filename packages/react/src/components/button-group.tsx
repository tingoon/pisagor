import { buttonGroupRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";
import {
  Separator as SeparatorPrimitive,
  type SeparatorProps,
} from "./separator";

// #region Anatomy
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "ButtonGroup",
  recipe: buttonGroupRecipe,
});

const Root = withProvider("fieldset", "root");

const Text = withContext("div", "text");

function Separator({
  orientation = "vertical",
  className,
  ...rest
}: SeparatorProps) {
  const slots = useSlots();

  return (
    <SeparatorPrimitive
      {...rest}
      className={slots.separator({ className })}
      data-button-group-separator=""
      orientation={orientation}
    />
  );
}
// #endregion

Separator.displayName = "ButtonGroup.Separator";

export const ButtonGroup = Object.assign(Root, {
  Separator,
  Text,
});

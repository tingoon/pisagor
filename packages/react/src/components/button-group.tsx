import type { ButtonGroupRootContract } from "@pisagor/contracts";
import { buttonGroupRecipe } from "@pisagor/recipes";
import type { ComponentProps, FunctionComponent } from "react";
import { createSlotContext } from "../internal";
import { Separator, type SeparatorProps } from "./separator";

// #region Context
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "ButtonGroup",
  recipe: buttonGroupRecipe,
});
// #endregion

// #region Anatomy
export const ButtonGroupRoot = withProvider(
  "fieldset",
  "root",
) as FunctionComponent<ComponentProps<"fieldset"> & ButtonGroupRootContract>;

export const ButtonGroupText = withContext("div", "text");

export function ButtonGroupSeparator({
  orientation = "vertical",
  className,
  ...rest
}: SeparatorProps) {
  const slots = useSlots();

  return (
    <Separator
      {...rest}
      className={slots.separator({ className })}
      data-part="separator"
      data-scope="button-group"
      orientation={orientation}
    />
  );
}
// #endregion

// #region Types
export type ButtonGroupProps = ComponentProps<typeof ButtonGroupRoot>;
export type ButtonGroupTextProps = ComponentProps<typeof ButtonGroupText>;
// #endregion

ButtonGroupSeparator.displayName = "ButtonGroup.Separator";

export const ButtonGroup = Object.assign(ButtonGroupRoot, {
  Separator: ButtonGroupSeparator,
  Text: ButtonGroupText,
});

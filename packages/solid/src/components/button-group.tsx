import type { ButtonGroupRootContract } from "@pisagor/contracts";
import { buttonGroupRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { splitProps } from "solid-js";
import { createSlotContext } from "../internal";
import { Separator as SeparatorLine, type SeparatorProps } from "./separator";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "ButtonGroup",
  recipe: buttonGroupRecipe,
});
// #endregion

// #region Types
export type ButtonGroupProps = ComponentProps<"fieldset"> &
  ButtonGroupRootContract;

export type ButtonGroupTextProps = ComponentProps<"div">;
const Root: Component<ButtonGroupProps> = withProvider<
  ComponentProps<"fieldset"> & ButtonGroupRootContract
>("fieldset", { name: "Root" });

const Text = withContext<ComponentProps<"div">>("div", {
  name: "Text",
});

function Separator(props: SeparatorProps): JSX.Element {
  const [local, rest] = splitProps(props, ["orientation", "class"]);
  const styles = useStyles();

  return (
    <SeparatorLine
      {...rest}
      class={styles.slots.separator({ class: local.class })}
      data-button-group-separator=""
      orientation={local.orientation ?? "vertical"}
    />
  );
}
// #endregion

export const ButtonGroup = Object.assign(Root, {
  Separator,
  Text,
});

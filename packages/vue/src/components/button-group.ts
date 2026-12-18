import type { ButtonGroupRootContract } from "@pisagor/contracts";
import { buttonGroupRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType } from "vue";
import { type ClassValue, createSlotContext } from "../internal";
import { Separator as SeparatorPrimitive } from "./separator";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "ButtonGroup",
  recipe: buttonGroupRecipe,
});
// #endregion

type ArkPart = Parameters<typeof h>[0];

// #region Types
export interface ButtonGroupProps extends ButtonGroupRootContract {
  class?: unknown;
}
const Root = withProvider<ButtonGroupRootContract>("fieldset", {
  name: "Root",
});

const Text = withContext("div", { name: "Text" });

const SeparatorPart = defineComponent({
  inheritAttrs: false,
  name: "ButtonGroup.Separator",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    orientation: {
      default: "vertical",
      type: String as PropType<"horizontal" | "vertical">,
    },
  },
  setup(props, { attrs }) {
    const { slots } = useStyles();

    return () =>
      h(SeparatorPrimitive as ArkPart, {
        ...attrs,
        class: slots.separator({ class: props.class }),
        dataPart: "separator",
        dataScope: "button-group",
        orientation: props.orientation,
      });
  },
});
// #endregion

export const ButtonGroup = Object.assign(Root, {
  Separator: SeparatorPart,
  Text,
});

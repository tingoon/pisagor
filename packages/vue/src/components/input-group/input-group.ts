import {
  inputGroupControlRecipe,
  inputGroupTextareaControlRecipe,
} from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { defineComponent, h, type PropType } from "vue";
import type { ClassValue } from "../../internal";
import { Input as InputField, type InputProps } from "../input/input";
import { Textarea as TextareaField, type TextareaProps } from "../textarea";

type ArkPart = Parameters<typeof h>[0];

// #region Types
export interface InputGroupInputProps {
  class?: unknown;
}

export interface InputGroupTextareaProps {
  class?: unknown;
}
// #endregion

export const Input = defineComponent({
  inheritAttrs: false,
  name: "Input",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    classNames: {
      default: undefined,
      type: Object as PropType<InputProps["classNames"]>,
    },
    recipe: {
      default: inputGroupControlRecipe,
      type: Function as PropType<typeof inputGroupControlRecipe>,
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(InputField as ArkPart, {
        ...(attrs as object),
        class: cn(props.recipe(), props.class),
        classNames: {
          ...props.classNames,
          clearableRoot: cn(props.recipe(), props.classNames?.clearableRoot),
        },
      });
  },
});

export const Textarea = defineComponent({
  inheritAttrs: false,
  name: "Textarea",
  props: {
    classNames: {
      default: undefined,
      type: Object as PropType<TextareaProps["classNames"]>,
    },
    recipe: {
      default: inputGroupTextareaControlRecipe,
      type: Function as PropType<typeof inputGroupTextareaControlRecipe>,
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(TextareaField as ArkPart, {
        ...(attrs as object),
        classNames: {
          ...props.classNames,
          clearableRoot: cn(props.recipe(), props.classNames?.clearableRoot),
        },
      });
  },
});

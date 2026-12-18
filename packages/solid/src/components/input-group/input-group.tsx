import {
  inputGroupControlRecipe,
  inputGroupTextareaControlRecipe,
} from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { JSX } from "solid-js";
import { splitProps } from "solid-js";
import { Input as InputField, type InputProps } from "../input/input";
import { Textarea as TextareaField, type TextareaProps } from "../textarea";

export function Input(props: InputProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class", "classNames"]);

  return (
    <InputField
      {...rest}
      class={inputGroupControlRecipe({ class: local.class })}
      classNames={{
        ...local.classNames,
        clearableRoot: cn(
          inputGroupControlRecipe(),
          local.classNames?.clearableRoot,
        ),
      }}
    />
  );
}

export function Textarea(props: TextareaProps): JSX.Element {
  const [local, rest] = splitProps(props, ["classNames"]);

  return (
    <TextareaField
      {...rest}
      classNames={{
        ...local.classNames,
        clearableRoot: cn(
          inputGroupTextareaControlRecipe(),
          local.classNames?.clearableRoot,
        ),
      }}
    />
  );
}

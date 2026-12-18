import {
  inputGroupControlRecipe,
  inputGroupTextareaControlRecipe,
} from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { Input as InputField, type InputProps } from "../input/input";
import { Textarea as TextareaField, type TextareaProps } from "../textarea";

// #region Anatomy
export function Input({ className, classNames, ...rest }: InputProps) {
  return (
    <InputField
      {...rest}
      className={inputGroupControlRecipe({ className })}
      classNames={{
        ...classNames,
        clearableRoot: cn(inputGroupControlRecipe(), classNames?.clearableRoot),
      }}
    />
  );
}

export function Textarea({ classNames, ...rest }: TextareaProps) {
  return (
    <TextareaField
      {...rest}
      classNames={{
        ...classNames,
        clearableRoot: cn(
          inputGroupTextareaControlRecipe(),
          classNames?.clearableRoot,
        ),
      }}
    />
  );
}
// #endregion

// #region Display Names
Input.displayName = "InputGroup.Input";
Textarea.displayName = "InputGroup.Textarea";
// #endregion

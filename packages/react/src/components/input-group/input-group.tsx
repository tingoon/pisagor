import {
  inputGroupControlRecipe,
  inputGroupTextareaControlRecipe,
} from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { Input, type InputProps } from "../input/input";
import { Textarea, type TextareaProps } from "../textarea";

// #region Anatomy
export function Input({ className, classNames, ...rest }: InputProps) {
  return (
    <Input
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
    <Textarea
      {...rest}
      classNames={{
        ...classNames,
        rootLayout: cn(
          inputGroupTextareaControlRecipe(),
          classNames?.rootLayout,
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

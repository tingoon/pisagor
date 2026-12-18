import type {
  InputGroupTextRootContract,
  InputGroupAddonRootContract,
  InputGroupButtonRootContract,
} from "@pisagor/contracts";
import {
  type FormControlGroupShellVariantProps,
  formControlGroupShellRecipe,
  type InputGroupButtonVariantProps,
  inputGroupAddonRecipe,
  inputGroupButtonRecipe,
  inputGroupRootRecipe,
  inputGroupTextRecipe,
} from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { ComponentProps, MouseEvent } from "react";
import type { FormControlVariant } from "../../internal";
import { Button, type ButtonProps } from "../button";
import { useFormControlSurface } from "../surface/use-form-control-surface";

export type InputGroupProps = ComponentProps<"div"> &
  FormControlGroupShellVariantProps;

export type InputGroupAddonProps = ComponentProps<"div"> &
  InputGroupAddonRootContract;

export type InputGroupButtonProps = Omit<ButtonProps, "size" | "recipe"> &
  InputGroupButtonVariantProps &
  InputGroupButtonRootContract;

export type InputGroupTextProps = ComponentProps<"span"> &
  InputGroupTextRootContract;

// #region Anatomy
export function InputGroupRoot({
  size = "md",
  variant: variantProp,
  className,
  ...rest
}: InputGroupProps) {
  const resolved = {
    surfaceVariant: useFormControlSurface(),
    variant: variantProp ?? ("primary" as FormControlVariant),
  };
  const shellArgs = {
    surfaceVariant: resolved.surfaceVariant,
    variant: resolved.variant,
  };
  const controlProps = { "data-variant": resolved.variant };

  return (
    <div
      {...rest}
      {...controlProps}
      className={formControlGroupShellRecipe({
        className: cn(inputGroupRootRecipe(), className),
        size,
        ...shellArgs,
      })}
      data-input-group-root=""
      data-size={size}
      role="group"
    />
  );
}

export function InputGroupAddon({
  align = "inline-start",
  recipe = inputGroupAddonRecipe,
  className,
  ...rest
}: InputGroupAddonProps) {
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    rest.onClick?.(event);
    if (event.defaultPrevented) {
      return;
    }
    if ((event.target as HTMLElement).closest("button")) {
      return;
    }
    event.currentTarget.parentElement
      ?.querySelector<HTMLElement>("input, textarea")
      ?.focus();
  };

  return (
    <div
      {...rest}
      className={recipe({ align, className })}
      data-align={align}
      data-input-group-addon=""
      onClick={handleClick}
    />
  );
}

export function InputGroupButton({
  size = "xs",
  variant = "ghost",
  recipe = inputGroupButtonRecipe,
  className,
  ...rest
}: InputGroupButtonProps) {
  return (
    <Button
      {...rest}
      className={recipe({ className, size })}
      data-input-group-button=""
      data-size={size}
      variant={variant}
    />
  );
}

export function InputGroupText({
  recipe = inputGroupTextRecipe,
  className,
  ...rest
}: InputGroupTextProps) {
  return (
    <span
      {...rest}
      className={recipe({ className })}
      data-input-group-text=""
    />
  );
}
// #endregion

// #region Display Names
InputGroupRoot.displayName = "InputGroup";
InputGroupAddon.displayName = "InputGroup.Addon";
InputGroupButton.displayName = "InputGroup.Button";
InputGroupText.displayName = "InputGroup.Text";
// #endregion

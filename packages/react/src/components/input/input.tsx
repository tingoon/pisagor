import {
  Field as ArkField,
  FieldInput as ArkFieldInput,
} from "@ark-ui/react/field";
import type { InputContract, InputRootContract } from "@pisagor/contracts";
import { inputRecipe, inputRootRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { ChangeEventHandler, RefAttributes } from "react";
import { useClearableInput } from "../../hooks";
import type { FormControlVariant } from "../../internal";
import { InputGroupRoot } from "../input-group/input-group-core";
import { useFormControlSurface } from "../surface/use-form-control-surface";
import { InputClearAddon } from "./input-clear-button";

export interface InputProps
  extends
    Omit<ArkField.InputProps, "size">,
    RefAttributes<HTMLInputElement>,
    InputRootContract,
    InputContract {
  /**
   * Whether to show a clear button when the input has a value.
   *
   * @remarks
   *   In controlled mode, pass `value` and update it via `onChange` or
   *   `onValueChange` when clearing.
   * @defaultValue false
   */
  clearable?: boolean;
  /** Called with the string value when the input changes. */
  onValueChange?: (value: string) => void;
  /**
   * Clearable-slot style recipe.
   *
   * @defaultValue inputRecipe
   */
  slotRecipe?: typeof inputRecipe;

  /**
   * Style recipe override.
   *
   * @defaultValue inputRootRecipe
   */
  recipe?: typeof inputRootRecipe;
}

// #region Component
export function Input({
  size = "md",
  variant: variantProp,
  clearable = false,
  defaultValue,
  disabled,
  readOnly,
  type = "text",
  value,
  ref,
  onChange,
  onValueChange,
  recipe = inputRootRecipe,
  slotRecipe = inputRecipe,
  className,
  classNames,
  ...rest
}: InputProps) {
  const resolved = {
    surfaceVariant: useFormControlSurface(),
    variant: variantProp ?? ("primary" as FormControlVariant),
  };

  const { canClear, handleChange, handleClear, mergedRef } = useClearableInput({
    clearable: clearable && type !== "file" && type !== "password",
    defaultValue,
    disabled,
    onChange,
    onValueChange,
    readOnly,
    ref,
    type,
    value,
  });

  const skipClearable = !clearable || type === "file" || type === "password";
  const shellArgs = {
    surfaceVariant: resolved.surfaceVariant,
    variant: resolved.variant,
  };
  const controlProps = { "data-variant": resolved.variant };
  const slots = slotRecipe();

  const changeHandler: ChangeEventHandler<HTMLInputElement> | undefined =
    skipClearable
      ? onChange || onValueChange
        ? (event) => {
            onChange?.(event);
            onValueChange?.(event.target.value);
          }
        : undefined
      : handleChange;

  if (skipClearable) {
    return (
      <ArkFieldInput
        {...rest}
        {...controlProps}
        className={recipe({ className, size, ...shellArgs })}
        data-size={size}
        defaultValue={defaultValue}
        disabled={disabled}
        onChange={changeHandler}
        readOnly={readOnly}
        ref={ref}
        type={type}
        value={value}
      />
    );
  }

  return (
    <InputGroupRoot size={size} variant={variantProp}>
      <ArkFieldInput
        {...rest}
        className={slots.clearableRoot({
          className: cn(className, classNames?.clearableRoot),
        })}
        data-size={size}
        defaultValue={defaultValue}
        disabled={disabled}
        onChange={handleChange}
        readOnly={readOnly}
        ref={mergedRef}
        type={type}
        value={value}
      />
      {canClear ? <InputClearAddon onClear={handleClear} /> : null}
    </InputGroupRoot>
  );
}
// #endregion

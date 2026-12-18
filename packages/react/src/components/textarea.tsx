import type { TextareaRootContract } from "@pisagor/contracts";
import { Field as ArkField } from "@ark-ui/react/field";
import { textareaRecipe } from "@pisagor/recipes";
import type { ChangeEventHandler, ComponentProps, ReactNode } from "react";
import { useClearableInput } from "../hooks";
import { createSlotContext } from "../utils";
import { Input } from "./input";
import {
  InputGroupAddon,
  InputGroupRoot,
} from "./input-group/input-group-core";
import { useFormControlSurface } from "./surface/use-form-control-surface";

// #region Anatomy
const { Context, withContext, withProvider, useSlots } = createSlotContext({
  name: "Textarea",
  recipe: textareaRecipe,
});

const Root = withProvider(ArkField.Textarea, {
  slot: "root",
  name: "Root",
});

const ClearableRoot = withContext(ArkField.Textarea, "clearableRoot");

const GroupBase = withContext(InputGroupRoot, "group");

function Group({
  variant,
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  variant?: ComponentProps<typeof Root>["variant"];
}) {
  return (
    <GroupBase className={className} variant={variant}>
      {children}
    </GroupBase>
  );
}

function ClearAddon({ onClear }: { onClear: () => void }) {
  const slots = useSlots();

  return (
    <InputGroupAddon align="inline-end" className={slots.clearAddon()}>
      <Input.ClearButton onClear={onClear} />
    </InputGroupAddon>
  );
}

function Provider({
  children,
  clearable,
  size = "md",
  variant,
  surfaceVariant,
  recipe = textareaRecipe,
}: TextareaRootContract & { children: ReactNode }) {
  const surfaceFromContext = useFormControlSurface();
  const resolved = {
    clearable,
    size,
    surfaceVariant: surfaceVariant ?? surfaceFromContext,
    variant,
  };
  const slots = recipe(resolved);

  return (
    <Context value={{ slots, variants: resolved as never }}>{children}</Context>
  );
}
// #endregion

// #region Closed
export interface TextareaProps extends ComponentProps<typeof Root> {
  /**
   * Whether to show a clear button when the textarea has a value.
   *
   * @defaultValue false
   */
  clearable?: boolean;
  /** Called with the string value when the textarea changes. */
  onValueChange?: (value: string) => void;

  /**
   * Style recipe override.
   *
   * @defaultValue textareaRecipe
   */
  recipe?: typeof textareaRecipe;
}

function TextareaShorthand({
  size = "md",
  variant,
  clearable = false,
  defaultValue,
  disabled,
  readOnly,
  value,
  ref,
  onChange,
  onValueChange,
  recipe,
  className,
  ...rest
}: TextareaProps) {
  const { canClear, handleChange, handleClear, mergedRef } = useClearableInput({
    clearable,
    defaultValue,
    disabled,
    onChange,
    onValueChange,
    readOnly,
    ref,
    value,
  });

  const skipClearable = !clearable;

  const changeHandler: ChangeEventHandler<HTMLTextAreaElement> | undefined =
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
      <Root
        {...rest}
        className={className}
        defaultValue={defaultValue}
        disabled={disabled}
        onChange={changeHandler}
        readOnly={readOnly}
        recipe={recipe}
        ref={ref}
        size={size}
        value={value}
        variant={variant}
      />
    );
  }

  return (
    <Provider
      clearable={canClear}
      recipe={recipe}
      size={size}
      variant={variant}
    >
      <Group variant={variant}>
        <ClearableRoot
          {...rest}
          className={className}
          defaultValue={defaultValue}
          disabled={disabled}
          onChange={handleChange}
          readOnly={readOnly}
          ref={mergedRef}
          value={value}
        />
        {canClear ? <ClearAddon onClear={handleClear} /> : null}
      </Group>
    </Provider>
  );
}
// #endregion

export const Textarea = Object.assign(TextareaShorthand, {
  ClearableRoot,
  Group,
  Root,
});

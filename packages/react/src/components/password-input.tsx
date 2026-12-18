import { PasswordInput as ArkPasswordInput } from "@ark-ui/react/password-input";
import { EyeIcon, EyeSlashIcon, XIcon } from "@phosphor-icons/react";
import type { PasswordInputRootContract } from "@pisagor/contracts";
import { passwordInputRecipe } from "@pisagor/recipes";
import type { ComponentProps, RefAttributes } from "react";
import { useClearableInput } from "../hooks";
import { createSlotContext } from "../utils";
import { InputGroup, type InputGroupButtonProps } from "./input-group";
import { useLocale } from "./provider/context";

// #region Anatomy
const { useClassNames, useSlots, withContext, withProvider } =
  createSlotContext({
    name: "PasswordInput",
    recipe: passwordInputRecipe,
  });

const Root = withProvider(ArkPasswordInput.Root, "root");

const Label = withContext(ArkPasswordInput.Label, "label");

const Control = withContext(ArkPasswordInput.Control, "control");

const Input = withContext(ArkPasswordInput.Input, "input");

const VisibilityTriggerBase = withContext(
  ArkPasswordInput.VisibilityTrigger,
  "visibilityTrigger",
);

/** Visibility trigger with a localized default `aria-label`. */
function VisibilityTrigger(props: PasswordInputVisibilityTriggerProps) {
  const { m } = useLocale();

  return (
    <VisibilityTriggerBase
      aria-label={m("passwordInput.togglePasswordVisibility")}
      {...props}
    />
  );
}

const Indicator = withContext(ArkPasswordInput.Indicator, "indicator");
// #endregion

export type PasswordInputVisibilityTriggerProps =
  ArkPasswordInput.VisibilityTriggerProps & {
    recipe?: typeof passwordInputRecipe;
  };

// #region Shorthand
export interface PasswordInputProps
  extends
    Pick<
      ComponentProps<typeof Root>,
      | "className"
      | "classNames"
      | "defaultVisible"
      | "invalid"
      | "onVisibilityChange"
      | "recipe"
      | "visible"
    >,
    Omit<ArkPasswordInput.InputProps, "className" | "size">,
    RefAttributes<HTMLInputElement>,
    PasswordInputRootContract {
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
  clearButtonProps?: InputGroupButtonProps;
  indicatorProps?: ArkPasswordInput.IndicatorProps;
  visibilityTriggerProps?: PasswordInputVisibilityTriggerProps;
}

function Field({
  canClear,
  clearButtonChildren,
  clearable,
  defaultValue,
  disabled,
  fallback,
  handleChange,
  handleClear,
  indicatorChildren,
  inputProps,
  mergedRef,
  onClearClick,
  readOnly,
  restClearButtonProps,
  restIndicatorProps,
  size,
  value,
  variant,
  visibilityTriggerProps,
}: {
  canClear: boolean;
  clearButtonChildren: InputGroupButtonProps["children"];
  clearable: boolean;
  defaultValue: PasswordInputProps["defaultValue"];
  disabled: PasswordInputProps["disabled"];
  fallback: ArkPasswordInput.IndicatorProps["fallback"];
  handleChange: ReturnType<typeof useClearableInput>["handleChange"];
  handleClear: ReturnType<typeof useClearableInput>["handleClear"];
  indicatorChildren: ArkPasswordInput.IndicatorProps["children"];
  inputProps: Omit<ArkPasswordInput.InputProps, "className" | "size">;
  mergedRef: ReturnType<typeof useClearableInput>["mergedRef"];
  onClearClick: InputGroupButtonProps["onClick"];
  readOnly: PasswordInputProps["readOnly"];
  restClearButtonProps: Omit<InputGroupButtonProps, "children" | "onClick">;
  restIndicatorProps: Omit<
    ArkPasswordInput.IndicatorProps,
    "children" | "fallback"
  >;
  size: NonNullable<PasswordInputProps["size"]>;
  value: PasswordInputProps["value"];
  variant: PasswordInputProps["variant"];
  visibilityTriggerProps: PasswordInputVisibilityTriggerProps | undefined;
}) {
  const { m } = useLocale();
  const classNames = useClassNames();
  const slots = useSlots();

  return (
    <Control
      render={
        <InputGroup
          data-clearable={clearable || undefined}
          size={size}
          variant={variant}
        >
          <Input
            {...inputProps}
            defaultValue={defaultValue}
            disabled={disabled}
            onChange={handleChange}
            readOnly={readOnly}
            ref={mergedRef}
            value={value}
            render={<InputGroup.Input clearable={false} />}
          />
          {canClear ? (
            <InputGroup.Addon
              align="inline-end"
              className={slots.clearAddon({
                className: classNames?.clearAddon,
              })}
            >
              <InputGroup.Button
                {...restClearButtonProps}
                aria-label={m("passwordInput.clear")}
                data-password-input-clear-trigger=""
                onClick={(event) => {
                  handleClear();
                  onClearClick?.(event);
                }}
                size="icon-xs"
                type="button"
                variant="ghost"
              >
                {clearButtonChildren ?? <XIcon />}
              </InputGroup.Button>
            </InputGroup.Addon>
          ) : null}
          <InputGroup.Addon align="inline-end">
            <VisibilityTrigger
              {...visibilityTriggerProps}
              render={
                <InputGroup.Button size="icon-xs" variant="ghost">
                  <Indicator
                    {...restIndicatorProps}
                    fallback={fallback ?? <EyeSlashIcon />}
                  >
                    {indicatorChildren ?? <EyeIcon />}
                  </Indicator>
                </InputGroup.Button>
              }
            />
          </InputGroup.Addon>
        </InputGroup>
      }
    />
  );
}

function PasswordInputShorthand({
  size = "md",
  variant,
  clearable = false,
  defaultValue,
  defaultVisible,
  disabled,
  invalid,
  readOnly,
  value,
  clearButtonProps,
  indicatorProps,
  ref,
  visibilityTriggerProps,
  visible,
  onChange,
  onValueChange,
  onVisibilityChange,
  recipe = passwordInputRecipe,
  className,
  classNames,
  // InputGroup reads the surface from context; keep it off the DOM input.
  surfaceVariant: _surfaceVariant,
  ...inputProps
}: PasswordInputProps) {
  const { fallback, children, ...restIndicatorProps } = indicatorProps ?? {};
  const {
    onClick: onClearClick,
    children: clearButtonChildren,
    ...restClearButtonProps
  } = clearButtonProps ?? {};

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

  return (
    <Root
      className={className}
      classNames={classNames}
      data-size={size}
      defaultVisible={defaultVisible}
      invalid={invalid}
      onVisibilityChange={onVisibilityChange}
      recipe={recipe}
      visible={visible}
    >
      <Field
        canClear={canClear}
        clearButtonChildren={clearButtonChildren}
        clearable={clearable}
        defaultValue={defaultValue}
        disabled={disabled}
        fallback={fallback}
        handleChange={handleChange}
        handleClear={handleClear}
        indicatorChildren={children}
        inputProps={inputProps}
        mergedRef={mergedRef}
        onClearClick={onClearClick}
        readOnly={readOnly}
        restClearButtonProps={restClearButtonProps}
        restIndicatorProps={restIndicatorProps}
        size={size}
        value={value}
        variant={variant}
        visibilityTriggerProps={visibilityTriggerProps}
      />
    </Root>
  );
}
// #endregion

// #region Display Names
VisibilityTrigger.displayName = "PasswordInput.VisibilityTrigger";
PasswordInputShorthand.displayName = "PasswordInput";
// #endregion

export const PasswordInput = Object.assign(PasswordInputShorthand, {
  Control,
  Indicator,
  Input,
  Label,
  Root,
  VisibilityTrigger,
});

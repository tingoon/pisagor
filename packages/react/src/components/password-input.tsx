import { PasswordInput as ArkPasswordInput } from "@ark-ui/react/password-input";
import type {
  PasswordInputControlProps,
  PasswordInputIndicatorProps,
  PasswordInputInputProps,
  PasswordInputLabelProps,
  PasswordInputRootProps as PasswordInputRootPrimitiveProps,
  PasswordInputVisibilityTriggerProps as PasswordInputVisibilityTriggerPrimitiveProps,
} from "@ark-ui/react/password-input";
import { EyeIcon, EyeSlashIcon, XIcon } from "@phosphor-icons/react";
import type {
  PasswordInputContract,
  PasswordInputRootContract,
} from "@pisagor/contracts";
import { passwordInputRecipe } from "@pisagor/recipes";
import type { RefAttributes } from "react";
import { useClearableInput } from "../hooks";
import { createSlotContext } from "../internal";
import { InputGroup, type InputGroupButtonProps } from "./input-group";
import { useLocale } from "./provider/context";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "PasswordInput",
  recipe: passwordInputRecipe,
});
// #endregion

// #region Types

export type PasswordInputRootProps = PasswordInputRootPrimitiveProps & {
  /** Style recipe override. */
  recipe?: PasswordInputRootContract["recipe"];
};

type PasswordInputShorthandRootProps = Pick<
  PasswordInputRootPrimitiveProps,
  "className" | "defaultVisible" | "invalid" | "onVisibilityChange" | "visible"
>;

export type PasswordInputVisibilityTriggerProps =
  PasswordInputVisibilityTriggerPrimitiveProps;

export type {
  PasswordInputControlProps,
  PasswordInputIndicatorProps,
  PasswordInputInputProps,
  PasswordInputLabelProps,
};

export interface PasswordInputProps
  extends
    PasswordInputShorthandRootProps,
    Omit<PasswordInputInputProps, "className" | "size">,
    RefAttributes<HTMLInputElement>,
    PasswordInputRootContract,
    PasswordInputContract {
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
  indicatorProps?: PasswordInputIndicatorProps;
  visibilityTriggerProps?: PasswordInputVisibilityTriggerProps;
}
// #endregion

// #region Anatomy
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

// #region Shorthand
export function PasswordInputShorthand({
  size = "md",
  variant,
  classNames,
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
  // InputGroup reads the surface from context; keep it off the DOM input.
  surfaceVariant: _surfaceVariant,
  ...inputProps
}: PasswordInputProps) {
  const { m } = useLocale();
  const { fallback, children, ...restIndicatorProps } = indicatorProps ?? {};
  const {
    onClick: onClearClick,
    children: clearButtonChildren,
    ...restClearButtonProps
  } = clearButtonProps ?? {};

  const slots = recipe();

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
      data-size={size}
      defaultVisible={defaultVisible}
      invalid={invalid}
      onVisibilityChange={onVisibilityChange}
      recipe={recipe}
      visible={visible}
    >
      <Control
        className={classNames?.control}
        render={
          <InputGroup
            data-clearable={clearable || undefined}
            size={size}
            variant={variant}
          >
            <Input
              {...inputProps}
              className={classNames?.input}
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
                  data-part="clear-trigger"
                  data-scope="password-input"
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
                className={classNames?.visibilityTrigger}
                render={
                  <InputGroup.Button size="icon-xs" variant="ghost">
                    <Indicator
                      {...restIndicatorProps}
                      className={classNames?.indicator}
                      fallback={fallback ?? <EyeSlashIcon />}
                    >
                      {children ?? <EyeIcon />}
                    </Indicator>
                  </InputGroup.Button>
                }
              />
            </InputGroup.Addon>
          </InputGroup>
        }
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

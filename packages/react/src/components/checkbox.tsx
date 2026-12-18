import { Checkbox as ArkCheckbox } from "@ark-ui/react/checkbox";
import { CheckIcon, MinusIcon } from "@phosphor-icons/react";
import { checkboxGroupRecipe, checkboxRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { useVariants, withContext, withProvider } = createSlotContext({
  name: "Checkbox",
  recipe: checkboxRecipe,
});

function Group({
  onValueChange,
  recipe = checkboxGroupRecipe,
  className,
  ...rest
}: CheckboxGroupProps) {
  return (
    <ArkCheckbox.Group
      {...rest}
      className={recipe({ className })}
      onValueChange={onValueChange}
    />
  );
}

const Root = withProvider(ArkCheckbox.Root, "root");

const ControlBase = withContext(ArkCheckbox.Control, {
  slot: "control",
  name: "Control",
});

/**
 * Control; mirrors the root `variant` as `data-variant`. Render your own
 * indicators.
 */
function Control(props: ArkCheckbox.ControlProps) {
  const variants = useVariants();
  const variant =
    (variants as { variant?: "primary" | "secondary" }).variant ??
    ("primary" as const);

  return <ControlBase {...props} data-variant={variant} />;
}

const Indicator = withContext(ArkCheckbox.Indicator, "indicator");

const Label = withContext(ArkCheckbox.Label, "label");
// #endregion

export interface CheckboxGroupProps extends Omit<
  ArkCheckbox.GroupProps,
  "onValueChange"
> {
  onValueChange?: (value: string[]) => void;

  /**
   * Style recipe override.
   *
   * @defaultValue checkboxGroupRecipe
   */
  recipe?: typeof checkboxGroupRecipe;
}

// #region Shorthand
export interface CheckboxProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  /** Visible label rendered next to the control. */
  label?: ReactNode;
}

function CheckboxShorthand({ label, tabIndex, ...rest }: CheckboxProps) {
  return (
    <Root {...rest}>
      <Control>
        <Indicator>
          <CheckIcon />
        </Indicator>
        <Indicator indeterminate>
          <MinusIcon />
        </Indicator>
      </Control>
      {label ? <Label>{label}</Label> : null}
      <ArkCheckbox.HiddenInput tabIndex={tabIndex} />
    </Root>
  );
}

CheckboxShorthand.displayName = "Checkbox";
// #endregion

export type { CheckboxCheckedState } from "@ark-ui/react";

export const Checkbox = Object.assign(CheckboxShorthand, {
  Control,
  Group,
  HiddenInput: ArkCheckbox.HiddenInput,
  Indicator,
  Label,
  Root,
});

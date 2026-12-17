import { Checkbox as ArkCheckbox } from "@ark-ui/react/checkbox";
import type {
  CheckboxControlProps,
  CheckboxGroupProps as CheckboxGroupPrimitiveProps,
  CheckboxRootProps as CheckboxRootPrimitiveProps,
} from "@ark-ui/react/checkbox";
import { CheckIcon, MinusIcon } from "@phosphor-icons/react";
import type {
  CheckboxContract,
  CheckboxGroupRootContract,
  CheckboxRootContract,
} from "@pisagor/contracts";
import { checkboxGroupRecipe, checkboxRecipe } from "@pisagor/recipes";
import type { ReactNode } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { useVariants, withContext, withProvider } = createSlotContext({
  name: "Checkbox",
  recipe: checkboxRecipe,
});
// #endregion

// #region Types
export interface CheckboxGroupProps
  extends
    Omit<CheckboxGroupPrimitiveProps, "onValueChange">,
    CheckboxGroupRootContract {
  onValueChange?: (value: string[]) => void;
}

type CheckboxRootProps = CheckboxRootPrimitiveProps & CheckboxRootContract;

export interface CheckboxProps
  extends Omit<CheckboxRootProps, "children">, CheckboxContract {
  /** Visible label rendered next to the control. */
  label?: ReactNode;
}
// #endregion

// #region Anatomy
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
function Control(props: CheckboxControlProps) {
  const variants = useVariants();
  const variant =
    (variants as CheckboxRootContract).variant ?? ("primary" as const);

  return <ControlBase {...props} data-variant={variant} />;
}

const Indicator = withContext(ArkCheckbox.Indicator, "indicator");

const Label = withContext(ArkCheckbox.Label, "label");
// #endregion

// #region Shorthand
export function CheckboxShorthand({
  classNames,
  label,
  tabIndex,
  ...rest
}: CheckboxProps) {
  return (
    <Root {...rest}>
      <Control className={classNames?.control}>
        <Indicator className={classNames?.indicator}>
          <CheckIcon />
        </Indicator>
        <Indicator className={classNames?.indicator} indeterminate>
          <MinusIcon />
        </Indicator>
      </Control>
      {label ? <Label className={classNames?.label}>{label}</Label> : null}
      <ArkCheckbox.HiddenInput tabIndex={tabIndex} />
    </Root>
  );
}

CheckboxShorthand.displayName = "Checkbox";
// #endregion

export type { CheckboxCheckedState } from "@ark-ui/react/checkbox";
export type { CheckboxRootProps };

export const Checkbox = Object.assign(CheckboxShorthand, {
  Control,
  Group,
  HiddenInput: ArkCheckbox.HiddenInput,
  Indicator,
  Label,
  Root,
});

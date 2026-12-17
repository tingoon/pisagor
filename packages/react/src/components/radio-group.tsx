import { RadioGroup as ArkRadioGroup } from "@ark-ui/react/radio-group";
import type {
  RadioGroupItemProps as RadioGroupItemPrimitiveProps,
  RadioGroupItemTextProps,
  RadioGroupLabelProps,
  RadioGroupRootProps as RadioGroupRootPrimitiveProps,
} from "@ark-ui/react/radio-group";
import type {
  RadioGroupContract,
  RadioGroupItemRootContract,
  RadioGroupPresetItem as BaseRadioGroupPresetItem,
  RadioGroupRootContract,
} from "@pisagor/contracts";
import {
  fieldRecipe,
  radioGroupItemRecipe,
  radioGroupRecipe,
} from "@pisagor/recipes";
import type { ReactNode } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "RadioGroup",
  recipe: radioGroupItemRecipe,
});
// #endregion

// #region Types
interface RadioGroupPresetItem extends Omit<BaseRadioGroupPresetItem, "label"> {
  label: ReactNode;
}

export type RadioGroupRootProps = Omit<
  RadioGroupRootPrimitiveProps,
  "onValueChange"
> &
  RadioGroupRootContract & {
    onValueChange?: (value: string | null) => void;
  };

export interface RadioGroupProps
  extends Omit<RadioGroupRootProps, "children">, RadioGroupContract {
  items?: RadioGroupPresetItem[];
}

type RadioGroupItemProps = RadioGroupItemPrimitiveProps &
  RadioGroupItemRootContract;
// #endregion

// #region Anatomy
function Root({
  children,
  onValueChange,
  recipe = radioGroupRecipe,
  className,
  ...rest
}: RadioGroupRootProps) {
  return (
    <ArkRadioGroup.Root
      {...rest}
      className={recipe({ className })}
      onValueChange={
        onValueChange ? (details) => onValueChange(details.value) : undefined
      }
    >
      {children}
    </ArkRadioGroup.Root>
  );
}

const Item = withProvider(ArkRadioGroup.Item, {
  slot: "root",
  name: "Item",
});

const ItemControl = withContext(ArkRadioGroup.ItemControl, {
  slot: "control",
  name: "ItemControl",
});

function ItemText({ children, className, ...rest }: RadioGroupItemTextProps) {
  return (
    <ArkRadioGroup.ItemText
      {...rest}
      className={fieldRecipe().label({ className })}
    >
      {children}
    </ArkRadioGroup.ItemText>
  );
}

const ItemHiddenInput = ArkRadioGroup.ItemHiddenInput;

function Label({ children, className, ...rest }: RadioGroupLabelProps) {
  return (
    <ArkRadioGroup.Label
      {...rest}
      className={fieldRecipe().label({ className })}
    >
      {children}
    </ArkRadioGroup.Label>
  );
}
// #endregion

// #region Shorthand
export function RadioGroupShorthand({ items = [], ...rest }: RadioGroupProps) {
  return (
    <Root {...rest}>
      {items.map((item) => (
        <Item disabled={item.disabled} key={item.value} value={item.value}>
          <ItemControl />
          <ItemText>{item.label}</ItemText>
          <ItemHiddenInput />
        </Item>
      ))}
    </Root>
  );
}

RadioGroupShorthand.displayName = "RadioGroup";
// #endregion

export type {
  RadioGroupItemControlProps,
  RadioGroupItemHiddenInputProps,
  RadioGroupItemTextProps,
  RadioGroupLabelProps,
} from "@ark-ui/react/radio-group";
export type { RadioGroupItemProps };

export const RadioGroup = Object.assign(RadioGroupShorthand, {
  Item,
  ItemControl,
  ItemHiddenInput,
  ItemText,
  Label,
  Root,
});

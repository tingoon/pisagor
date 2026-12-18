import { RadioGroup as ArkRadioGroup } from "@ark-ui/react/radio-group";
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
import { createSlotContext } from "../utils";

interface PresetItem extends Omit<BaseRadioGroupPresetItem, "label"> {
  label: ReactNode;
}

export type RadioGroupRootProps = Omit<
  ArkRadioGroup.RootProps,
  "onValueChange"
> & {
  onValueChange?: (value: string | null) => void;
} & RadioGroupRootContract;

type RadioGroupItemProps = ArkRadioGroup.ItemProps & RadioGroupItemRootContract;

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "RadioGroup",
  recipe: radioGroupItemRecipe,
});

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
  slot: "item",
  name: "Item",
});

const ItemControl = withContext(ArkRadioGroup.ItemControl, {
  slot: "itemControl",
  name: "ItemControl",
});

function ItemText({
  children,
  className,
  ...rest
}: ArkRadioGroup.ItemTextProps) {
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

function Label({ children, className, ...rest }: ArkRadioGroup.LabelProps) {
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
export interface RadioGroupProps
  extends Omit<RadioGroupRootProps, "children">, RadioGroupContract {
  items?: PresetItem[];
}

function RadioGroupShorthand({ items = [], ...rest }: RadioGroupProps) {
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

export type { RadioGroupItemProps };

export const RadioGroup = Object.assign(RadioGroupShorthand, {
  Item,
  ItemControl,
  ItemHiddenInput,
  ItemText,
  Label,
  Root,
});

import { SegmentGroup as ArkSegmentGroup } from "@ark-ui/react/segment-group";
import type {
  SegmentGroupPresetItem as BaseSegmentGroupPresetItem,
  SegmentGroupContract,
} from "@pisagor/contracts";
import { segmentGroupRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@pisagor/utils";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "SegmentGroup",
  recipe: segmentGroupRecipe,
});

const RootBase = withProvider(ArkSegmentGroup.Root, "root");

function Root({
  orientation = "horizontal",
  variant = "default",
  children,
  onValueChange,
  ...rest
}: Omit<ComponentProps<typeof RootBase>, "onValueChange"> & {
  /**
   * The visual variant of the segment group.
   *
   * @defaultValue "default"
   */
  variant?: "default" | "underline";
  onValueChange?: (value: string | null) => void;
}) {
  return (
    <RootBase
      {...rest}
      data-variant={variant}
      onValueChange={
        onValueChange ? (details) => onValueChange(details.value) : undefined
      }
      orientation={orientation}
    >
      {children}
    </RootBase>
  );
}

const Item = withContext(ArkSegmentGroup.Item, "item");

const ItemControl = withContext(ArkSegmentGroup.ItemControl, "itemControl");

const ItemHiddenInput = ArkSegmentGroup.ItemHiddenInput;

const ItemText = withContext(ArkSegmentGroup.ItemText, "itemText");

const Indicator = withContext(ArkSegmentGroup.Indicator, "indicator");
// #endregion

interface PresetItem extends Omit<BaseSegmentGroupPresetItem, "label"> {
  label: ReactNode;
}

export type SegmentGroupItemProps = ArkSegmentGroup.ItemProps;

// #region Shorthand
export interface SegmentGroupProps
  extends Omit<ComponentProps<typeof Root>, "children">, SegmentGroupContract {
  items?: PresetItem[];
}

function SegmentGroupShorthand({
  className,
  items,
  ...rest
}: SegmentGroupProps) {
  return (
    <Root {...rest} className={className}>
      <Indicator />
      {items?.map((item) => (
        <Item disabled={item.disabled} key={item.value} value={item.value}>
          <ItemText>{item.label}</ItemText>
          <ItemControl />
          <ItemHiddenInput />
        </Item>
      ))}
    </Root>
  );
}

SegmentGroupShorthand.displayName = "SegmentGroup";
// #endregion

// #region Display Names
Root.displayName = "SegmentGroup.Root";
// #endregion

export const SegmentGroup = Object.assign(SegmentGroupShorthand, {
  Indicator,
  Item,
  ItemControl,
  ItemHiddenInput,
  ItemText,
  Root,
});

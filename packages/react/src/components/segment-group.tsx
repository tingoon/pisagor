import { SegmentGroup as ArkSegmentGroup } from "@ark-ui/react/segment-group";
import type {
  SegmentGroupItemProps as SegmentGroupItemPrimitiveProps,
  SegmentGroupRootProps as SegmentGroupRootPrimitiveProps,
} from "@ark-ui/react/segment-group";
import type {
  SegmentGroupPresetItem as BaseSegmentGroupPresetItem,
  SegmentGroupRootContract,
  SegmentGroupContract,
} from "@pisagor/contracts";
import { segmentGroupRecipe } from "@pisagor/recipes";
import type { FunctionComponent, ReactNode } from "react";
import { cn } from "@pisagor/utils";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "SegmentGroup",
  recipe: segmentGroupRecipe,
});
// #endregion

// #region Types
type SegmentGroupVariant = "default" | "underline";

interface SegmentGroupPresetItem extends Omit<
  BaseSegmentGroupPresetItem,
  "label"
> {
  label: ReactNode;
}

export interface SegmentGroupRootProps
  extends
    Omit<SegmentGroupRootPrimitiveProps, "onValueChange">,
    Omit<SegmentGroupRootContract, "items"> {
  /**
   * The visual variant of the segment group.
   *
   * @defaultValue "default"
   */
  variant?: SegmentGroupVariant;
  onValueChange?: (value: string | null) => void;
}

export interface SegmentGroupProps
  extends
    Omit<SegmentGroupRootProps, "children" | "recipe">,
    SegmentGroupRootContract,
    SegmentGroupContract {
  items?: SegmentGroupPresetItem[];
}

export type SegmentGroupItemProps = SegmentGroupItemPrimitiveProps;
// #endregion

// #region Anatomy
const SegmentGroupRootBase = withProvider(
  ArkSegmentGroup.Root,
  "root",
) as FunctionComponent<
  SegmentGroupRootPrimitiveProps & Omit<SegmentGroupRootContract, "items">
>;

export function SegmentGroupRoot({
  orientation = "horizontal",
  variant = "default",
  children,
  onValueChange,
  ...rest
}: SegmentGroupRootProps) {
  return (
    <SegmentGroupRootBase
      {...rest}
      data-variant={variant}
      onValueChange={
        onValueChange ? (details) => onValueChange(details.value) : undefined
      }
      orientation={orientation}
    >
      {children}
    </SegmentGroupRootBase>
  );
}

const SegmentGroupItem = withContext(ArkSegmentGroup.Item, "item");

const SegmentGroupItemControl = withContext(
  ArkSegmentGroup.ItemControl,
  "itemControl",
);

const SegmentGroupItemHiddenInput = ArkSegmentGroup.ItemHiddenInput;

const SegmentGroupItemText = withContext(ArkSegmentGroup.ItemText, "itemText");

const SegmentGroupIndicator = withContext(
  ArkSegmentGroup.Indicator,
  "indicator",
);
// #endregion

// #region Shorthand
export function SegmentGroupShorthand({
  classNames,
  className,
  items,
  ...rest
}: SegmentGroupProps) {
  return (
    <SegmentGroupRoot {...rest} className={cn(classNames?.root, className)}>
      <SegmentGroupIndicator className={classNames?.indicator} />
      {items?.map((item) => (
        <SegmentGroupItem
          className={classNames?.item}
          disabled={item.disabled}
          key={item.value}
          value={item.value}
        >
          <SegmentGroupItemText className={classNames?.itemText}>
            {item.label}
          </SegmentGroupItemText>
          <SegmentGroupItemControl className={classNames?.itemControl} />
          <SegmentGroupItemHiddenInput />
        </SegmentGroupItem>
      ))}
    </SegmentGroupRoot>
  );
}

SegmentGroupShorthand.displayName = "SegmentGroup";
// #endregion

// #region Display Names
SegmentGroupRoot.displayName = "SegmentGroup.Root";

// #endregion

export type {
  SegmentGroupIndicatorProps,
  SegmentGroupItemControlProps,
  SegmentGroupItemHiddenInputProps,
  SegmentGroupItemTextProps,
} from "@ark-ui/react/segment-group";

export const SegmentGroup = Object.assign(SegmentGroupShorthand, {
  Indicator: SegmentGroupIndicator,
  Item: SegmentGroupItem,
  ItemControl: SegmentGroupItemControl,
  ItemHiddenInput: SegmentGroupItemHiddenInput,
  ItemText: SegmentGroupItemText,
  Root: SegmentGroupRoot,
});

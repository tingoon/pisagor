import { SegmentGroup as SegmentGroupPrimitive } from "@ark-ui/solid";
import type {
  SegmentGroupIndicatorProps,
  SegmentGroupItemProps as SegmentGroupItemPrimitiveProps,
  SegmentGroupItemTextProps,
  SegmentGroupRootProps as SegmentGroupRootPrimitiveProps,
} from "@ark-ui/solid";
import type {
  SegmentGroupPresetItem as BaseSegmentGroupPresetItem,
  SegmentGroupRootContract,
  SegmentGroupContract,
} from "@pisagor/contracts";
import { segmentGroupRecipe } from "@pisagor/recipes";
import type { Component, JSX, ComponentProps } from "solid-js";
import { For, splitProps } from "solid-js";
import { cn } from "@pisagor/utils";
import { createSlotContext } from "../internal";

// #region Anatomy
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
  label: JSX.Element;
}

export interface SegmentGroupRootProps
  extends
    Omit<SegmentGroupRootPrimitiveProps, "onValueChange">,
    Omit<SegmentGroupRootContract, "items"> {
  variant?: SegmentGroupVariant;
  onValueChange?: (value: string | null) => void;
}

export type SegmentGroupItemProps = SegmentGroupItemPrimitiveProps;
const RootBase: Component<
  SegmentGroupRootPrimitiveProps & Omit<SegmentGroupRootContract, "items">
> = withProvider<
  ComponentProps<typeof SegmentGroupPrimitive.Root> & SegmentGroupRootContract
>(SegmentGroupPrimitive.Root, { name: "Root" });

export function Root(props: SegmentGroupRootProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "orientation",
    "variant",
    "children",
    "onValueChange",
  ]);

  return (
    <RootBase
      {...rest}
      data-variant={local.variant ?? "default"}
      onValueChange={
        local.onValueChange
          ? (details) => local.onValueChange?.(details.value)
          : undefined
      }
      orientation={local.orientation ?? "horizontal"}
    >
      {local.children}
    </RootBase>
  );
}

const Item = withContext<SegmentGroupItemProps>(SegmentGroupPrimitive.Item, {
  name: "Item",
});

const ItemControl = withContext<
  ComponentProps<typeof SegmentGroupPrimitive.ItemControl>
>(SegmentGroupPrimitive.ItemControl, { name: "ItemControl" });

const ItemHiddenInput = SegmentGroupPrimitive.ItemHiddenInput;

const ItemText: Component<SegmentGroupItemTextProps> = withContext<
  ComponentProps<typeof SegmentGroupPrimitive.ItemText>
>(SegmentGroupPrimitive.ItemText, { name: "ItemText" });

const Indicator: Component<SegmentGroupIndicatorProps> = withContext<
  ComponentProps<typeof SegmentGroupPrimitive.Indicator>
>(SegmentGroupPrimitive.Indicator, { name: "Indicator" });
// #endregion

// #region Shorthand
export interface SegmentGroupProps
  extends
    Omit<SegmentGroupRootProps, "children" | "recipe">,
    SegmentGroupRootContract,
    SegmentGroupContract {
  items?: SegmentGroupPresetItem[];
}

export function SegmentGroupShorthand(props: SegmentGroupProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class", "classNames", "items"]);

  return (
    <Root {...rest} class={cn(local.classNames?.root, local.class)}>
      <Indicator class={local.classNames?.indicator} />
      <For each={local.items ?? []}>
        {(item) => (
          <Item
            class={local.classNames?.item}
            disabled={item.disabled}
            value={item.value}
          >
            <ItemText class={local.classNames?.itemText}>{item.label}</ItemText>
            <ItemControl class={local.classNames?.itemControl} />
            <ItemHiddenInput />
          </Item>
        )}
      </For>
    </Root>
  );
}
// #endregion

export type {
  SegmentGroupIndicatorProps,
  SegmentGroupItemControlProps,
  SegmentGroupItemHiddenInputProps,
  SegmentGroupItemTextProps,
} from "@ark-ui/solid";

export const SegmentGroup = Object.assign(SegmentGroupShorthand, {
  Indicator,
  Item,
  ItemControl,
  ItemHiddenInput,
  ItemText,
  Root,
});

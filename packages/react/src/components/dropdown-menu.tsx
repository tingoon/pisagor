import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { Portal } from "@ark-ui/react/portal";
import type { DropdownMenuItemRootContract } from "@pisagor/contracts";
import { dropdownMenuItemRecipe, dropdownMenuRecipe } from "@pisagor/recipes";
import type {
  ComponentProps,
  ComponentPropsWithRef,
  CSSProperties,
  ReactElement,
  ReactNode,
} from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "DropdownMenu",
  recipe: dropdownMenuRecipe,
});

const { withContext: withItemContext, withProvider: withItemProvider } =
  createSlotContext({
    name: "DropdownMenu",
    recipe: dropdownMenuItemRecipe,
  });

/** Zag looks menu elements up by `[data-scope="menu"]`; keep the Ark scope. */
const menuScope = { "data-scope": "menu" } as const;

const Root = withProvider(ArkMenu.Root, {
  slot: "root",
  defaultProps: { positioning: { placement: "bottom-end" } },
});

/** Nested menu root; opens to the side of its `TriggerItem`. */
const Sub = withProvider(ArkMenu.Root, {
  slot: "sub",
  name: "Sub",
  defaultProps: { positioning: { placement: "right-start" } },
});

const Trigger = withContext(ArkMenu.Trigger, {
  slot: "trigger",
  defaultProps: menuScope,
});

const Indicator = withContext(ArkMenu.Indicator, {
  slot: "indicator",
  defaultProps: menuScope,
});

const Positioner = withContext(ArkMenu.Positioner, {
  slot: "positioner",
  defaultProps: menuScope,
});

const Content = withContext(ArkMenu.Content, {
  slot: "content",
  defaultProps: menuScope,
});

const ArrowTip = withContext(ArkMenu.ArrowTip, {
  slot: "arrowTip",
  defaultProps: menuScope,
});

const Arrow = withContext(ArkMenu.Arrow, {
  slot: "arrow",
  defaultProps: menuScope,
});

const ItemGroup = withContext(ArkMenu.ItemGroup, {
  slot: "itemGroup",
  defaultProps: menuScope,
});

const ItemGroupLabel = withContext(ArkMenu.ItemGroupLabel, {
  slot: "itemGroupLabel",
  defaultProps: menuScope,
});

const RadioItemGroup = withContext(ArkMenu.RadioItemGroup, {
  slot: "radioItemGroup",
  part: "item-group",
  defaultProps: menuScope,
});

const Separator = withContext(ArkMenu.Separator, {
  slot: "separator",
  defaultProps: menuScope,
});

const Shortcut = withContext("span", "shortcut");

const Item = withItemProvider(ArkMenu.Item, {
  slot: "item",
  name: "Item",
  defaultProps: menuScope,
});

const QuickItemBase = withItemProvider(ArkMenu.Item, {
  slot: "quickItem",
  name: "QuickItem",
  part: "item",
  defaultProps: menuScope,
});

/** Stacked icon + label item for quick-action grids. */
function QuickItem({ className, ...rest }: DropdownMenuItemProps) {
  const slots = useSlots();

  return <QuickItemBase {...rest} className={slots.quickItem({ className })} />;
}

const CheckboxItemBase = withItemProvider(ArkMenu.CheckboxItem, {
  slot: "checkboxItem",
  name: "CheckboxItem",
  part: "item",
  defaultProps: menuScope,
});

/** Checkbox item; inset by default to leave room for `ItemIndicator`. */
function CheckboxItem({
  inset = true,
  ...rest
}: DropdownMenuCheckboxItemProps) {
  return <CheckboxItemBase {...rest} inset={inset} />;
}

const RadioItemBase = withItemProvider(ArkMenu.RadioItem, {
  slot: "radioItem",
  name: "RadioItem",
  part: "item",
  defaultProps: menuScope,
});

/** Radio item; inset by default to leave room for `ItemIndicator`. */
function RadioItem({ inset = true, ...rest }: DropdownMenuRadioItemProps) {
  return <RadioItemBase {...rest} inset={inset} />;
}

const TriggerItem = withItemProvider(ArkMenu.TriggerItem, {
  slot: "triggerItem",
  name: "TriggerItem",
  defaultProps: menuScope,
});

const ItemText = withItemContext(ArkMenu.ItemText, {
  slot: "itemText",
  name: "ItemText",
  defaultProps: menuScope,
});

const ItemIndicator = withItemContext(ArkMenu.ItemIndicator, {
  slot: "itemIndicator",
  name: "ItemIndicator",
  defaultProps: menuScope,
});

QuickItem.displayName = "DropdownMenu.QuickItem";
CheckboxItem.displayName = "DropdownMenu.CheckboxItem";
RadioItem.displayName = "DropdownMenu.RadioItem";
// #endregion

export type DropdownMenuTriggerProps = ArkMenu.TriggerProps;

export type DropdownMenuIndicatorProps = ArkMenu.IndicatorProps;

export type DropdownMenuPositionerProps = ArkMenu.PositionerProps;

export type DropdownMenuContentProps = ArkMenu.ContentProps;

export type DropdownMenuArrowProps = ArkMenu.ArrowProps;

export type DropdownMenuArrowTipProps = ArkMenu.ArrowTipProps;

export type DropdownMenuItemGroupProps = ArkMenu.ItemGroupProps;

export type DropdownMenuItemGroupLabelProps = ArkMenu.ItemGroupLabelProps;

export type DropdownMenuRadioItemGroupProps = ArkMenu.RadioItemGroupProps;

export type DropdownMenuSeparatorProps = ArkMenu.SeparatorProps;

export type DropdownMenuItemRootProps = ArkMenu.ItemProps &
  DropdownMenuItemRootContract;

export type DropdownMenuItemProps = DropdownMenuItemRootProps;

export type DropdownMenuCheckboxItemProps = ArkMenu.CheckboxItemProps &
  DropdownMenuItemRootContract;

export type DropdownMenuRadioItemProps = ArkMenu.RadioItemProps &
  DropdownMenuItemRootContract;

export type DropdownMenuTriggerItemProps = ArkMenu.TriggerItemProps &
  DropdownMenuItemRootContract;

export type DropdownMenuItemTextProps = ArkMenu.ItemTextProps;

export type DropdownMenuItemIndicatorProps = ArkMenu.ItemIndicatorProps;

// #region Shorthand
export interface DropdownMenuProps extends ComponentProps<typeof Root> {
  /** Menu items. */
  children?: ReactNode;
  /**
   * Whether to render an arrow pointing at the trigger.
   *
   * @defaultValue false
   */
  showArrow?: boolean;
  /** Trigger element that opens the menu. */
  trigger?: ReactElement;
}

function DropdownMenuShorthand({
  children,
  showArrow = false,
  trigger,
  ...rest
}: DropdownMenuProps) {
  return (
    <Root {...rest}>
      {trigger !== undefined && <Trigger render={trigger} />}

      <Portal>
        <Positioner>
          <Content>
            {showArrow && (
              <Arrow
                style={
                  {
                    "--arrow-background": "var(--popover)",
                    "--arrow-size": "calc(1.5 * var(--spacing))",
                  } as CSSProperties
                }
              >
                <ArrowTip />
              </Arrow>
            )}

            {children}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

export const DropdownMenu = Object.assign(DropdownMenuShorthand, {
  Arrow,
  ArrowTip,
  CheckboxItem,
  Content,
  Indicator,
  Item,
  ItemGroup,
  ItemGroupLabel,
  ItemIndicator,
  ItemText,
  Positioner,
  QuickItem,
  RadioItem,
  RadioItemGroup,
  Root,
  Separator,
  Shortcut,
  Sub,
  Trigger,
  TriggerItem,
});

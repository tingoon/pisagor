import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { Portal } from "@ark-ui/react/portal";
import type {
  MenuArrowProps,
  MenuArrowTipProps,
  MenuCheckboxItemProps,
  MenuContentProps,
  MenuIndicatorProps,
  MenuItemGroupLabelProps,
  MenuItemGroupProps,
  MenuItemIndicatorProps,
  MenuItemProps,
  MenuItemTextProps,
  MenuPositionerProps,
  MenuRadioItemGroupProps,
  MenuRadioItemProps,
  MenuRootProps,
  MenuSeparatorProps,
  MenuTriggerItemProps,
  MenuTriggerProps,
} from "@ark-ui/react/menu";
import type {
  DropdownMenuContract,
  DropdownMenuItemRootContract,
  DropdownMenuRootContract,
} from "@pisagor/contracts";
import { dropdownMenuItemRecipe, dropdownMenuRecipe } from "@pisagor/recipes";
import type {
  ComponentPropsWithRef,
  CSSProperties,
  ReactElement,
  ReactNode,
} from "react";
import { createSlotContext } from "../internal";

// #region Context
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
// #endregion

// #region Types
export type DropdownMenuRootProps = MenuRootProps & DropdownMenuRootContract;

export type DropdownMenuTriggerProps = MenuTriggerProps;

export type DropdownMenuIndicatorProps = MenuIndicatorProps;

export type DropdownMenuPositionerProps = MenuPositionerProps;

export type DropdownMenuContentProps = MenuContentProps;

export type DropdownMenuArrowProps = MenuArrowProps;

export type DropdownMenuArrowTipProps = MenuArrowTipProps;

export type DropdownMenuItemGroupProps = MenuItemGroupProps;

export type DropdownMenuItemGroupLabelProps = MenuItemGroupLabelProps;

export type DropdownMenuRadioItemGroupProps = MenuRadioItemGroupProps;

export type DropdownMenuSeparatorProps = MenuSeparatorProps;

export type DropdownMenuItemRootProps = MenuItemProps &
  DropdownMenuItemRootContract;

export type DropdownMenuItemProps = DropdownMenuItemRootProps;

export type DropdownMenuCheckboxItemProps = MenuCheckboxItemProps &
  DropdownMenuItemRootContract;

export type DropdownMenuRadioItemProps = MenuRadioItemProps &
  DropdownMenuItemRootContract;

export type DropdownMenuTriggerItemProps = MenuTriggerItemProps &
  DropdownMenuItemRootContract;

export type DropdownMenuItemTextProps = MenuItemTextProps;

export type DropdownMenuItemIndicatorProps = MenuItemIndicatorProps;

export type DropdownMenuShortcutProps = ComponentPropsWithRef<"span">;

export interface DropdownMenuProps
  extends DropdownMenuRootProps, DropdownMenuContract {
  /** Menu items. */
  children?: ReactNode;
  /**
   * Whether to render an arrow pointing at the trigger.
   *
   * @defaultValue false
   */
  showArrow?: boolean;
  /** Trigger element that opens the menu. */
  trigger?: ReactNode;
}
// #endregion

// #region Anatomy
const Root = withProvider(ArkMenu.Root, {
  slot: "root",
  defaultProps: { positioning: { placement: "bottom-end" } },
});

/** Nested menu root; opens to the side of its `TriggerItem`. */
const Sub = withProvider(ArkMenu.Root, {
  slot: "root",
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
  slot: "root",
  name: "Item",
  defaultProps: menuScope,
});

const QuickItemBase = withItemProvider(ArkMenu.Item, {
  slot: "root",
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
  slot: "root",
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
  slot: "root",
  name: "RadioItem",
  part: "item",
  defaultProps: menuScope,
});

/** Radio item; inset by default to leave room for `ItemIndicator`. */
function RadioItem({ inset = true, ...rest }: DropdownMenuRadioItemProps) {
  return <RadioItemBase {...rest} inset={inset} />;
}

const TriggerItem = withItemProvider(ArkMenu.TriggerItem, {
  slot: "root",
  name: "TriggerItem",
  defaultProps: menuScope,
});

const ItemText = withItemContext(ArkMenu.ItemText, {
  slot: "text",
  name: "ItemText",
  defaultProps: menuScope,
});

const ItemIndicator = withItemContext(ArkMenu.ItemIndicator, {
  slot: "indicator",
  name: "ItemIndicator",
  defaultProps: menuScope,
});

QuickItem.displayName = "DropdownMenu.QuickItem";
CheckboxItem.displayName = "DropdownMenu.CheckboxItem";
RadioItem.displayName = "DropdownMenu.RadioItem";
// #endregion

// #region Shorthand
export function DropdownMenuShorthand({
  children,
  classNames,
  showArrow = false,
  trigger,
  ...rest
}: DropdownMenuProps) {
  return (
    <Root {...rest}>
      {trigger !== undefined && (
        <Trigger
          className={classNames?.trigger}
          render={trigger as ReactElement}
        />
      )}

      <Portal>
        <Positioner className={classNames?.positioner}>
          <Content className={classNames?.content}>
            {showArrow && (
              <Arrow
                className={classNames?.arrow}
                style={
                  {
                    "--arrow-background": "var(--popover)",
                    "--arrow-size": "calc(1.5 * var(--spacing))",
                  } as CSSProperties
                }
              >
                <ArrowTip className={classNames?.arrowTip} />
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

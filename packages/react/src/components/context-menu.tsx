import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { Portal } from "@ark-ui/react/portal";
import type { ContextMenuRootContract } from "@pisagor/contracts";
import { contextMenuRecipe, dropdownMenuRecipe } from "@pisagor/recipes";
import type {
  ComponentProps,
  ComponentPropsWithRef,
  ReactElement,
  ReactNode,
} from "react";
import { DropdownMenu } from "./dropdown-menu";

export type ContextMenuContextTriggerProps = ArkMenu.ContextTriggerProps &
  ContextMenuRootContract;

// #region Anatomy
function ContextTrigger({
  recipe = contextMenuRecipe,
  className,
  ...rest
}: ContextMenuContextTriggerProps) {
  return <ArkMenu.ContextTrigger {...rest} className={recipe({ className })} />;
}

function Shortcut({ className, ...rest }: ComponentPropsWithRef<"span">) {
  return (
    <span
      {...rest}
      className={dropdownMenuRecipe().shortcut({ className })}
      data-context-menu-shortcut=""
    />
  );
}

ContextTrigger.displayName = "ContextMenu.ContextTrigger";
Shortcut.displayName = "ContextMenu.Shortcut";
// #endregion

// #region Shorthand
export interface ContextMenuProps extends Omit<
  ComponentProps<typeof DropdownMenu.Root>,
  "children"
> {
  /** Menu items. */
  children?: ReactNode;
  /** Area that opens the menu on right-click or long press. */
  trigger?: ReactElement;
}

function ContextMenuShorthand({
  children,
  trigger,
  ...rest
}: ContextMenuProps) {
  return (
    <DropdownMenu.Root {...rest}>
      {trigger !== undefined && <ContextTrigger>{trigger}</ContextTrigger>}

      <Portal>
        <DropdownMenu.Positioner>
          <DropdownMenu.Content>{children}</DropdownMenu.Content>
        </DropdownMenu.Positioner>
      </Portal>
    </DropdownMenu.Root>
  );
}
// #endregion

export const ContextMenu = Object.assign(ContextMenuShorthand, {
  Arrow: DropdownMenu.Arrow,
  ArrowTip: DropdownMenu.ArrowTip,
  CheckboxItem: DropdownMenu.CheckboxItem,
  Content: DropdownMenu.Content,
  ContextTrigger,
  Indicator: DropdownMenu.Indicator,
  Item: DropdownMenu.Item,
  ItemGroup: DropdownMenu.ItemGroup,
  ItemGroupLabel: DropdownMenu.ItemGroupLabel,
  ItemIndicator: DropdownMenu.ItemIndicator,
  ItemText: DropdownMenu.ItemText,
  Positioner: DropdownMenu.Positioner,
  RadioItem: DropdownMenu.RadioItem,
  RadioItemGroup: DropdownMenu.RadioItemGroup,
  Root: DropdownMenu.Root,
  Separator: DropdownMenu.Separator,
  Shortcut,
  Sub: DropdownMenu.Sub,
  TriggerItem: DropdownMenu.TriggerItem,
});

import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import type { MenuContract, MenuItemRootContract } from "@pisagor/contracts";
import { menuItemRecipe, menuRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { createContext, use } from "react";
import type { ComponentProps, ComponentPropsWithRef } from "react";
import { createSlotContext } from "../internal";
import { useLocale } from "./provider/context";

// #region Context
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "Menu",
  recipe: menuRecipe,
});
// #endregion

// #region Anatomy
const MenuRootBase = withProvider("nav", "root");

export function MenuRoot({
  "aria-label": ariaLabelProp,
  ...rest
}: ComponentProps<typeof MenuRootBase>) {
  const { m } = useLocale();
  const ariaLabel = m("menu.label", ariaLabelProp);

  return <MenuRootBase {...rest} aria-label={ariaLabel} />;
}

/** True inside `Menu.List`, so separators render as `<li>`. */
const MenuInsideListContext = createContext(false);

const MenuListBase = withContext("ul", {
  slot: "list",
  defaultProps: { role: "list" },
});

export function MenuList(props: MenuListProps) {
  return (
    <MenuInsideListContext value={true}>
      <MenuListBase {...props} />
    </MenuInsideListContext>
  );
}

export const MenuGroup = withContext("div", {
  slot: "group",
  defaultProps: { role: "group" },
});

export const MenuGroupLabel = withContext("div", "groupLabel");

export function MenuItem({
  variant = "default",
  type = "button",
  recipe = menuItemRecipe,
  className,
  ...rest
}: MenuItemProps) {
  const slots = useSlots();

  return (
    <li className={slots.wrapper()} data-part="item-wrapper" data-scope="menu">
      <ark.button
        {...rest}
        className={cn(recipe({ variant }), className)}
        data-part="item"
        data-scope="menu"
        data-variant={variant}
        type={type}
      />
    </li>
  );
}

export function MenuLink({
  active = false,
  className,
  ...rest
}: MenuLinkProps) {
  const slots = useSlots();

  return (
    <li className={slots.wrapper()} data-part="item-wrapper" data-scope="menu">
      <ark.a
        {...rest}
        aria-current={active ? "page" : undefined}
        className={slots.link({ className })}
        data-active={active}
        data-part="link"
        data-scope="menu"
      />
    </li>
  );
}

const MenuSeparatorDiv = withContext("div", {
  slot: "separator",
  defaultProps: { "aria-hidden": true, role: "separator" },
});

const MenuSeparatorItem = withContext("li", {
  slot: "separator",
  defaultProps: { "aria-hidden": true, role: "separator" },
});

export function MenuSeparator(props: MenuSeparatorProps) {
  const insideList = use(MenuInsideListContext);

  return insideList ? (
    <MenuSeparatorItem {...(props as ComponentPropsWithRef<"li">)} />
  ) : (
    <MenuSeparatorDiv {...props} />
  );
}

export const MenuShortcut = withContext("span", "shortcut");
// #endregion

// #region Types
export type MenuRootProps = ComponentProps<typeof MenuRoot>;
export type MenuPartProps = ComponentPropsWithRef<"div">;
export type MenuListProps = ComponentPropsWithRef<"ul">;

export type MenuItemProps = HTMLArkProps<"button"> & MenuItemRootContract;

export interface MenuLinkProps extends HTMLArkProps<"a"> {
  /** Whether the link represents the current page */
  active?: boolean;
}

export type MenuGroupLabelProps = ComponentPropsWithRef<"div">;
export type MenuSeparatorProps = ComponentPropsWithRef<"div">;
export type MenuShortcutProps = ComponentPropsWithRef<"span">;

export type MenuProps = MenuRootProps & MenuContract;
// #endregion

// #region Display Names
MenuRoot.displayName = "Menu";
MenuItem.displayName = "Menu.Item";
MenuLink.displayName = "Menu.Link";
MenuList.displayName = "Menu.List";
MenuSeparator.displayName = "Menu.Separator";
// #endregion

export const Menu = Object.assign(MenuRoot, {
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Item: MenuItem,
  Link: MenuLink,
  List: MenuList,
  Root: MenuRoot,
  Separator: MenuSeparator,
  Shortcut: MenuShortcut,
});

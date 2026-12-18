import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import type { MenuItemRootContract } from "@pisagor/contracts";
import { menuItemRecipe, menuRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { createContext, use } from "react";
import type { ComponentProps, ComponentPropsWithRef } from "react";
import { createSlotContext } from "../utils";
import { useLocale } from "./provider/context";

// #region Anatomy
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "Menu",
  recipe: menuRecipe,
});

const RootBase = withProvider("nav", "root");

function Root({
  "aria-label": ariaLabelProp,
  ...rest
}: ComponentProps<typeof RootBase>) {
  const { m } = useLocale();
  const ariaLabel = m("menu.label", ariaLabelProp);

  return <RootBase {...rest} aria-label={ariaLabel} />;
}

/** True inside `Menu.List`, so separators render as `<li>`. */
const InsideListContext = createContext(false);

const ListBase = withContext("ul", {
  slot: "list",
  defaultProps: { role: "list" },
});

function List(props: ComponentProps<typeof ListBase>) {
  return (
    <InsideListContext value={true}>
      <ListBase {...props} />
    </InsideListContext>
  );
}

const Group = withContext("div", {
  slot: "group",
  defaultProps: { role: "group" },
});

const GroupLabel = withContext("div", "groupLabel");

function Item({
  variant = "default",
  type = "button",
  recipe = menuItemRecipe,
  className,
  ...rest
}: MenuItemProps) {
  const slots = useSlots();

  return (
    <li className={slots.wrapper()} data-menu-item-wrapper="">
      <ark.button
        {...rest}
        className={cn(recipe({ variant }), className)}
        data-menu-item=""
        data-variant={variant}
        type={type}
      />
    </li>
  );
}

function Link({ active = false, className, ...rest }: MenuLinkProps) {
  const slots = useSlots();

  return (
    <li className={slots.wrapper()} data-menu-item-wrapper="">
      <ark.a
        {...rest}
        aria-current={active ? "page" : undefined}
        className={slots.link({ className })}
        data-active={active}
        data-menu-link=""
      />
    </li>
  );
}

const SeparatorDiv = withContext("div", {
  slot: "separator",
  defaultProps: { "aria-hidden": true, role: "separator" },
});

const SeparatorItem = withContext("li", {
  slot: "separator",
  defaultProps: { "aria-hidden": true, role: "separator" },
});

function Separator(props: ComponentPropsWithRef<"div">) {
  const insideList = use(InsideListContext);

  return insideList ? (
    <SeparatorItem {...(props as ComponentPropsWithRef<"li">)} />
  ) : (
    <SeparatorDiv {...props} />
  );
}

const Shortcut = withContext("span", "shortcut");
// #endregion

export type MenuItemProps = HTMLArkProps<"button"> &
  MenuItemRootContract & {
    recipe?: typeof menuItemRecipe;
  };

export interface MenuLinkProps extends HTMLArkProps<"a"> {
  /** Whether the link represents the current page */
  active?: boolean;
}

// #region Display Names
Root.displayName = "Menu";
Item.displayName = "Menu.Item";
Link.displayName = "Menu.Link";
List.displayName = "Menu.List";
Separator.displayName = "Menu.Separator";
// #endregion

export const Menu = Object.assign(Root, {
  Group,
  GroupLabel,
  Item,
  Link,
  List,
  Root,
  Separator,
  Shortcut,
});

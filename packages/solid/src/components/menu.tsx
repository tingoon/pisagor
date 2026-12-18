import { ark, type HTMLArkProps } from "@ark-ui/solid";
import type {
  MenuContract,
  MenuItemRootContract,
  MenuRootContract,
} from "@pisagor/contracts";
import { menuItemRecipe, menuRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { Component, ComponentProps, JSX } from "solid-js";
import { createContext, splitProps, useContext } from "solid-js";
import { createSlotContext } from "../internal";
import { useLocale } from "./provider/context";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "Menu",
  recipe: menuRecipe,
});
// #endregion

export type MenuRootProps = ComponentProps<"nav"> & MenuRootContract;

export type MenuProps = MenuRootProps & MenuContract;

export type MenuPartProps = ComponentProps<"div">;
export type MenuListProps = ComponentProps<"ul">;

export type MenuItemProps = HTMLArkProps<"button"> & MenuItemRootContract;

export interface MenuLinkProps extends HTMLArkProps<"a"> {
  active?: boolean;
}

export type MenuGroupLabelProps = ComponentProps<"div">;
export type MenuSeparatorProps = ComponentProps<"div">;
export type MenuShortcutProps = ComponentProps<"span">;

const RootBase: Component<MenuRootProps> = withProvider<
  ComponentProps<"nav"> & MenuRootContract
>("nav", { name: "Root" });

function Root(props: MenuRootProps): JSX.Element {
  const { m } = useLocale();
  const [local, rest] = splitProps(props, ["aria-label"]);

  return (
    <RootBase {...rest} aria-label={m("menu.label", local["aria-label"])} />
  );
}

/** True inside `Menu.List`, so separators render as `<li>`. */
const InsideListContext = createContext(false);

const ListBase: Component<MenuListProps> = withContext<ComponentProps<"ul">>(
  "ul",
  {
    defaultProps: { role: "list" },
    name: "List",
  },
);

function List(props: MenuListProps): JSX.Element {
  return (
    <InsideListContext.Provider value={true}>
      <ListBase {...props} />
    </InsideListContext.Provider>
  );
}

const Group: Component<MenuPartProps> = withContext<ComponentProps<"div">>(
  "div",
  {
    defaultProps: { role: "group" },
    name: "Group",
  },
);

const GroupLabel: Component<MenuGroupLabelProps> = withContext<
  ComponentProps<"div">
>("div", { name: "GroupLabel" });

function Item(props: MenuItemProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "variant",
    "type",
    "recipe",
    "class",
  ]);
  const styles = useStyles();
  const variant = () => local.variant ?? "default";
  const recipe = () => local.recipe ?? menuItemRecipe;

  return (
    <li class={styles.slots.wrapper()} data-menu-item-wrapper="">
      <ark.button
        {...rest}
        class={cn(recipe()({ variant: variant() }), local.class)}
        data-menu-item=""
        data-variant={variant()}
        type={local.type ?? "button"}
      />
    </li>
  );
}

function Link(props: MenuLinkProps): JSX.Element {
  const [local, rest] = splitProps(props, ["active", "class"]);
  const styles = useStyles();
  const active = () => local.active ?? false;

  return (
    <li class={styles.slots.wrapper()} data-menu-item-wrapper="">
      <ark.a
        {...rest}
        aria-current={active() ? "page" : undefined}
        class={styles.slots.link({ class: local.class })}
        data-active={active()}
        data-menu-link=""
      />
    </li>
  );
}

const SeparatorDiv: Component<MenuSeparatorProps> = withContext<
  ComponentProps<"div">
>("div", {
  defaultProps: { "aria-hidden": true, role: "separator" },
  name: "Separator",
});

const SeparatorItem: Component<ComponentProps<"li">> = withContext<
  ComponentProps<"li">
>("li", {
  defaultProps: { "aria-hidden": true, role: "separator" },
  name: "Separator",
});

function Separator(props: MenuSeparatorProps): JSX.Element {
  const insideList = useContext(InsideListContext);

  return insideList ? (
    <SeparatorItem {...(props as ComponentProps<"li">)} />
  ) : (
    <SeparatorDiv {...props} />
  );
}

const Shortcut: Component<MenuShortcutProps> = withContext<
  ComponentProps<"span">
>("span", {
  name: "Shortcut",
});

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

import { ark, type HTMLArkProps } from "@ark-ui/solid";
import {
  bottomNavigationItemRecipe,
  bottomNavigationRecipe,
} from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { createContext, splitProps, useContext } from "solid-js";
import { createSlotContext } from "../internal";
import { useLocale } from "./provider/context";
import type {
  BottomNavigationItemRootContract,
  BottomNavigationRootContract,
} from "@pisagor/contracts";

// #region Anatomy
const {
  withContext: withBottomNavigationContext,
  withProvider: withBottomNavigationProvider,
} = createSlotContext({
  name: "BottomNavigation",
  recipe: bottomNavigationRecipe,
});

const {
  withContext: withBottomNavigationItemContext,
  withProvider: withBottomNavigationItemProvider,
} = createSlotContext({
  name: "BottomNavigation",
  recipe: bottomNavigationItemRecipe,
});

const ValueContext = createContext<() => string | undefined>(() => undefined);
// #endregion

// #region Types
export interface BottomNavigationRootProps
  extends ComponentProps<"nav">, BottomNavigationRootContract {
  /**
   * Value of the item for the current page; that item gets
   * `aria-current="page"`.
   */
  value?: string;
}

export type BottomNavigationProps = BottomNavigationRootProps;

export type BottomNavigationListProps = ComponentProps<"div">;

export interface BottomNavigationItemProps
  extends HTMLArkProps<"a">, BottomNavigationItemRootContract {
  /** Marks the item as the current page. Defaults to `value === root value`. */
  current?: boolean;
  /** Whether the item is disabled. */
  disabled?: boolean;
  /** Identifier compared with the root `value`. */
  value?: string;
}

export type BottomNavigationItemIconProps = ComponentProps<"span">;

export type BottomNavigationItemLabelProps = ComponentProps<"span">;
const Nav: Component<ComponentProps<"nav">> = withBottomNavigationProvider<
  ComponentProps<"nav">
>("nav", { name: "Root" });

function Root(props: BottomNavigationRootProps): JSX.Element {
  const { m } = useLocale();
  const [local, rest] = splitProps(props, ["value", "aria-label"]);

  return (
    <ValueContext.Provider value={() => local.value}>
      <Nav
        {...rest}
        aria-label={m("bottomNavigation.label", local["aria-label"])}
      />
    </ValueContext.Provider>
  );
}

const List: Component<BottomNavigationListProps> = withBottomNavigationContext<
  ComponentProps<"div">
>("div", {
  name: "List",
});

const ItemBase: Component<HTMLArkProps<"a">> = withBottomNavigationItemProvider<
  ComponentProps<typeof ark.a>
>(ark.a, {
  name: "Item",
  slot: "item",
});

function Item(props: BottomNavigationItemProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "current",
    "disabled",
    "value",
    "tabIndex",
  ]);
  const rootValue = useContext(ValueContext);
  const isCurrent = () =>
    local.current ??
    (local.value !== undefined &&
      rootValue() !== undefined &&
      local.value === rootValue());

  return (
    <ItemBase
      {...rest}
      aria-current={isCurrent() ? "page" : undefined}
      aria-disabled={local.disabled || undefined}
      data-current={isCurrent() ? "" : undefined}
      data-disabled={local.disabled ? "" : undefined}
      tabIndex={local.disabled ? -1 : local.tabIndex}
    />
  );
}

const ItemIcon: Component<BottomNavigationItemIconProps> =
  withBottomNavigationItemContext<ComponentProps<"span">>("span", {
    defaultProps: { "aria-hidden": true },
    name: "ItemIcon",
    slot: "itemIcon",
  });

const ItemLabel: Component<BottomNavigationItemLabelProps> =
  withBottomNavigationItemContext<ComponentProps<"span">>("span", {
    name: "ItemLabel",
    slot: "itemLabel",
  });
// #endregion

export const BottomNavigation = Object.assign(Root, {
  Item,
  ItemIcon,
  ItemLabel,
  List,
});

import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import {
  bottomNavigationItemRecipe,
  bottomNavigationRecipe,
} from "@pisagor/recipes";
import { createContext, use } from "react";
import type { ComponentProps, FunctionComponent } from "react";
import { createSlotContext } from "../utils";
import { useLocale } from "./provider/context";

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

const ValueContext = createContext<string | undefined>(undefined);

const Nav = withBottomNavigationProvider("nav", "root");

function Root({
  value,
  "aria-label": ariaLabel,
  ...rest
}: ComponentProps<typeof Nav> & {
  /**
   * Value of the item for the current page; that item gets
   * `aria-current="page"`.
   */
  value?: string;
}) {
  const { m } = useLocale();

  return (
    <ValueContext value={value}>
      <Nav {...rest} aria-label={m("bottomNavigation.label", ariaLabel)} />
    </ValueContext>
  );
}

const List = withBottomNavigationContext("div", "list");

const ItemBase = withBottomNavigationItemProvider(ark.a, {
  slot: "item",
  name: "Item",
  defaultProps: { "data-bottom-navigation-item": "" },
}) as FunctionComponent<HTMLArkProps<"a">>;

function Item({
  current,
  disabled,
  value,
  ...rest
}: BottomNavigationItemProps) {
  const rootValue = use(ValueContext);
  const isCurrent =
    current ??
    (value !== undefined && rootValue !== undefined && value === rootValue);

  return (
    <ItemBase
      {...rest}
      aria-current={isCurrent ? "page" : undefined}
      aria-disabled={disabled || undefined}
      data-current={isCurrent ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      tabIndex={disabled ? -1 : rest.tabIndex}
    />
  );
}

const ItemIcon = withBottomNavigationItemContext("span", {
  slot: "itemIcon",
  name: "ItemIcon",
  defaultProps: { "aria-hidden": true },
});

const ItemLabel = withBottomNavigationItemContext("span", {
  slot: "itemLabel",
  name: "ItemLabel",
});
// #endregion

export interface BottomNavigationItemProps extends HTMLArkProps<"a"> {
  /** Marks the item as the current page. Defaults to `value === root value`. */
  current?: boolean;
  /** Whether the item is disabled. */
  disabled?: boolean;
  /** Identifier compared with the root `value`. */
  value?: string;
}

// #region Display Names
Root.displayName = "BottomNavigation";
Item.displayName = "BottomNavigation.Item";
// #endregion

export const BottomNavigation = Object.assign(Root, {
  Item,
  ItemIcon,
  ItemLabel,
  List,
});

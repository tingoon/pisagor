import { ark, type HTMLArkProps } from "@ark-ui/solid";
import type {
  NavigationMenuContract,
  NavigationMenuRootContract,
} from "@pisagor/contracts";
import { navigationMenuRecipe } from "@pisagor/recipes";
import {
  focusNavigationMenuContentLink,
  handleNavigationMenuContentKeyDown,
  handleNavigationMenuListKeyDown,
} from "@pisagor/utils";
import type { Accessor, Component, ComponentProps, JSX } from "solid-js";
import {
  createSignal,
  createContext as createSolidContext,
  createUniqueId,
  splitProps,
  useContext,
} from "solid-js";
import { createSlotContext } from "../internal";
import { callEventHandler } from "../utils";
import { useLocale } from "./provider/context";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "NavigationMenu",
  recipe: navigationMenuRecipe,
});

interface NavigationMenuState {
  openId: Accessor<string | null>;
  setOpenId: (id: string | null) => void;
}

const StateContext = createSolidContext<NavigationMenuState>({
  openId: () => null,
  setOpenId: () => {},
});

interface NavigationMenuItemState {
  contentId: string;
  open: Accessor<boolean>;
  setOpen: (open: boolean) => void;
  focusTrigger: () => void;
  setTrigger: (element: HTMLButtonElement) => void;
}

const ItemContext = createSolidContext<NavigationMenuItemState>();

function useNavigationMenuItem(part: string) {
  const item = useContext(ItemContext);
  if (!item) {
    throw new Error(
      `NavigationMenu.${part} must be used in NavigationMenu.Item`,
    );
  }

  return item;
}
// #endregion

// #region Types
export type NavigationMenuContentProps = ComponentProps<"ul">;
export type NavigationMenuProps = ComponentProps<"nav"> &
  NavigationMenuRootContract &
  NavigationMenuContract;

export type NavigationMenuPartProps = ComponentProps<"ul">;
export type NavigationMenuItemProps = ComponentProps<"li">;
export type NavigationMenuTriggerProps = HTMLArkProps<"button">;

export type NavigationMenuIndicatorProps = HTMLArkProps<"span">;
export interface NavigationMenuLinkProps extends HTMLArkProps<"a"> {
  /** Whether the link represents the current page */
  active?: boolean;
}
const Nav: Component<NavigationMenuProps> = withProvider<
  ComponentProps<"nav"> & NavigationMenuRootContract
>("nav", { name: "Root" });

function Root(props: NavigationMenuProps): JSX.Element {
  const { m } = useLocale();
  const [openId, setOpenId] = createSignal<string | null>(null);

  return (
    <StateContext.Provider value={{ openId, setOpenId }}>
      <Nav aria-label={m("navigationMenu.label")} {...props} />
    </StateContext.Provider>
  );
}

const ListBase: Component<NavigationMenuPartProps> = withContext<
  ComponentProps<"ul">
>("ul", { name: "List" });

function List(props: NavigationMenuPartProps): JSX.Element {
  const [local, rest] = splitProps(props, ["onKeyDown"]);

  return (
    <ListBase
      {...rest}
      onKeyDown={(event) => {
        callEventHandler(local.onKeyDown, event);
        if (!event.defaultPrevented) {
          handleNavigationMenuListKeyDown(event);
        }
      }}
    />
  );
}

const ItemBase: Component<NavigationMenuItemProps> = withContext<
  ComponentProps<"li">
>("li", { name: "Item" });

function Item(props: NavigationMenuItemProps): JSX.Element {
  const [local, rest] = splitProps(props, ["onFocusOut", "onKeyDown"]);
  const state = useContext(StateContext);
  const id = createUniqueId();
  const contentId = `${id}-content`;
  let trigger: HTMLButtonElement | undefined;
  const open = () => state.openId() === id;
  const setOpen = (value: boolean) => state.setOpenId(value ? id : null);

  return (
    <ItemContext.Provider
      value={{
        contentId,
        focusTrigger: () => trigger?.focus(),
        open,
        setOpen,
        setTrigger: (element) => {
          trigger = element;
        },
      }}
    >
      <ItemBase
        {...rest}
        onFocusOut={(event) => {
          callEventHandler(local.onFocusOut, event);
          if (
            open() &&
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setOpen(false);
          }
        }}
        onKeyDown={(event) => {
          callEventHandler(local.onKeyDown, event);
          if (open() && event.key === "Escape") {
            event.preventDefault();
            setOpen(false);
            trigger?.focus();
          }
        }}
      />
    </ItemContext.Provider>
  );
}

function Trigger(props: NavigationMenuTriggerProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "children",
    "class",
    "onClick",
    "onKeyDown",
  ]);
  const styles = useStyles();
  const item = useNavigationMenuItem("Trigger");

  return (
    <ark.button
      {...rest}
      aria-controls={item.contentId}
      aria-expanded={item.open()}
      class={styles.slots.trigger({ class: local.class })}
      data-navigation-menu-trigger=""
      onClick={(event) => {
        callEventHandler(local.onClick, event);
        item.setOpen(!item.open());
      }}
      onKeyDown={(event) => {
        callEventHandler(local.onKeyDown, event);
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          item.setOpen(true);
          const position = event.key === "ArrowDown" ? "first" : "last";
          requestAnimationFrame(() =>
            focusNavigationMenuContentLink(item.contentId, position),
          );
        }
      }}
      ref={item.setTrigger}
      type="button"
    >
      {local.children}
    </ark.button>
  );
}

/** Open-state indicator for a trigger; pass your own icon (e.g. a caret). */
const Indicator = withContext<NavigationMenuIndicatorProps>(ark.span, {
  defaultProps: { "aria-hidden": true },
  name: "Indicator",
});

function Content(props: NavigationMenuContentProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class", "onKeyDown"]);
  const styles = useStyles();
  const item = useNavigationMenuItem("Content");

  return (
    <ul
      {...rest}
      class={styles.slots.content({ class: local.class })}
      data-navigation-menu-content=""
      data-state={item.open() ? "open" : "closed"}
      hidden={!item.open()}
      id={item.contentId}
      onKeyDown={(event) => {
        callEventHandler(local.onKeyDown, event);
        handleNavigationMenuContentKeyDown(event);
      }}
    />
  );
}

function Link(props: NavigationMenuLinkProps): JSX.Element {
  const [local, rest] = splitProps(props, ["active", "class"]);
  const styles = useStyles();
  const active = () => local.active ?? false;

  return (
    <ark.a
      {...rest}
      aria-current={active() ? "page" : undefined}
      class={styles.slots.link({ class: local.class })}
      data-active={active()}
      data-navigation-menu-link=""
    />
  );
}
// #endregion

export const NavigationMenu = Object.assign(Root, {
  Content,
  Indicator,
  Item,
  Link,
  List,
  Trigger,
});

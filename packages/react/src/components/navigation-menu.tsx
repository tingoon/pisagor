import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import type { NavigationMenuRootContract } from "@pisagor/contracts";
import { navigationMenuRecipe } from "@pisagor/recipes";
import { createContext, use, useId, useRef, useState } from "react";
import type {
  ComponentProps,
  ComponentPropsWithRef,
  KeyboardEvent,
} from "react";
import { createSlotContext } from "../utils";
import { useLocale } from "./provider/context";

type NavigationMenuProps = ComponentProps<"nav"> & NavigationMenuRootContract;

type NavigationMenuTriggerProps = HTMLArkProps<"button">;

export interface NavigationMenuLinkProps extends HTMLArkProps<"a"> {
  /** Whether the link represents the current page */
  active?: boolean;
}

// #region Helpers
const TOP_LEVEL_SELECTOR =
  ":scope > li > a, :scope > li > button, :scope > li > [data-navigation-menu-trigger]";

/** Arrow / Home / End navigation between top-level links and triggers. */
function handleListKeyDown(event: KeyboardEvent<HTMLUListElement>) {
  const target = event.target as HTMLElement;
  if (target.closest("[data-navigation-menu-content]")) {
    return;
  }
  const items = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>(TOP_LEVEL_SELECTOR),
  );
  const index = items.indexOf(target);
  if (index === -1) {
    return;
  }
  const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
  const next = rtl ? "ArrowLeft" : "ArrowRight";
  const prev = rtl ? "ArrowRight" : "ArrowLeft";
  const destination =
    event.key === next
      ? items[(index + 1) % items.length]
      : event.key === prev
        ? items[(index - 1 + items.length) % items.length]
        : event.key === "Home"
          ? items[0]
          : event.key === "End"
            ? items.at(-1)
            : undefined;
  if (!destination) {
    return;
  }
  event.preventDefault();
  destination.focus();
}

function focusContentLink(contentId: string, position: "first" | "last") {
  const links = document
    .getElementById(contentId)
    ?.querySelectorAll<HTMLElement>("a, button");
  if (!links?.length) {
    return;
  }
  (position === "first" ? links[0] : links[links.length - 1])?.focus();
}

const { useSlots, withContext, withProvider } = createSlotContext({
  name: "NavigationMenu",
  recipe: navigationMenuRecipe,
});

interface State {
  openId: string | null;
  setOpenId: (id: string | null) => void;
}

const StateContext = createContext<State>({
  openId: null,
  setOpenId: () => {},
});

interface ItemState {
  contentId: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: { current: HTMLButtonElement | null };
}

const ItemContext = createContext<ItemState | null>(null);

const Nav = withProvider("nav", "root");

function Root({ "aria-label": ariaLabel, ...rest }: NavigationMenuProps) {
  const { m } = useLocale();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <StateContext value={{ openId, setOpenId }}>
      <Nav {...rest} aria-label={m("navigationMenu.label", ariaLabel)} />
    </StateContext>
  );
}

const ListBase = withContext("ul", "list");

function List({ onKeyDown, ...rest }: ComponentProps<typeof ListBase>) {
  return (
    <ListBase
      {...rest}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) {
          handleListKeyDown(event);
        }
      }}
    />
  );
}

const ItemBase = withContext("li", "item");

function Item({ onBlur, onKeyDown, ...rest }: ComponentProps<typeof ItemBase>) {
  const { openId, setOpenId } = use(StateContext);
  const id = useId();
  const contentId = `${id}-content`;
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const open = openId === id;
  const setOpen = (value: boolean) => setOpenId(value ? id : null);

  return (
    <ItemContext value={{ contentId, open, setOpen, triggerRef }}>
      <ItemBase
        {...rest}
        onBlur={(event) => {
          onBlur?.(event);
          if (
            open &&
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setOpen(false);
          }
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (open && event.key === "Escape") {
            event.preventDefault();
            setOpen(false);
            triggerRef.current?.focus();
          }
        }}
      />
    </ItemContext>
  );
}

function Trigger({
  children,
  className,
  onClick,
  onKeyDown,
  ...rest
}: NavigationMenuTriggerProps) {
  const slots = useSlots();
  const item = use(ItemContext);

  if (!item) {
    throw new Error(
      "NavigationMenu.Trigger must be used in NavigationMenu.Item",
    );
  }

  return (
    <ark.button
      {...rest}
      aria-controls={item.contentId}
      aria-expanded={item.open}
      className={slots.trigger({ className })}
      data-navigation-menu-trigger=""
      onClick={(event) => {
        onClick?.(event);
        item.setOpen(!item.open);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          item.setOpen(true);
          const position = event.key === "ArrowDown" ? "first" : "last";
          requestAnimationFrame(() =>
            focusContentLink(item.contentId, position),
          );
        }
      }}
      ref={item.triggerRef}
      type="button"
    >
      {children}
    </ark.button>
  );
}

/** Open-state indicator for a trigger; pass your own icon (e.g. a caret). */
const Indicator = withContext("span", {
  slot: "indicator",
  defaultProps: { "aria-hidden": true },
});

function Content({
  className,
  onKeyDown,
  ...rest
}: ComponentPropsWithRef<"ul">) {
  const slots = useSlots();
  const item = use(ItemContext);

  if (!item) {
    throw new Error(
      "NavigationMenu.Content must be used in NavigationMenu.Item",
    );
  }

  return (
    <ul
      {...rest}
      className={slots.content({ className })}
      data-navigation-menu-content=""
      data-state={item.open ? "open" : "closed"}
      hidden={!item.open}
      id={item.contentId}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
          return;
        }
        const links = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>("a, button"),
        );
        const index = links.indexOf(event.target as HTMLElement);
        const next =
          event.key === "ArrowDown"
            ? links[(index + 1) % links.length]
            : links[(index - 1 + links.length) % links.length];
        event.preventDefault();
        next?.focus();
      }}
    />
  );
}

function Link({ active = false, className, ...rest }: NavigationMenuLinkProps) {
  const slots = useSlots();

  return (
    <ark.a
      {...rest}
      aria-current={active ? "page" : undefined}
      className={slots.link({ className })}
      data-active={active}
      data-navigation-menu-link=""
    />
  );
}
// #endregion

// #region Display Names
Root.displayName = "NavigationMenu";
List.displayName = "NavigationMenu.List";
Item.displayName = "NavigationMenu.Item";
Trigger.displayName = "NavigationMenu.Trigger";
Content.displayName = "NavigationMenu.Content";
Link.displayName = "NavigationMenu.Link";
// #endregion

export const NavigationMenu = Object.assign(Root, {
  Content,
  Indicator,
  Item,
  Link,
  List,
  Trigger,
});

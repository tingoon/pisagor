import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import { Portal } from "@ark-ui/react/portal";
import { useHotkey } from "@ark-ui/react/hotkeys";
import { XIcon } from "@phosphor-icons/react";
import type { SidebarRootContract } from "@pisagor/contracts";
import {
  type ButtonVariantProps,
  buttonRecipe,
  sheetRecipe,
  sidebarRecipe,
} from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ComponentPropsWithRef, CSSProperties } from "react";
import { useIsMobile } from "../hooks";
import { createSlotContext } from "../utils";
import { Button, type ButtonProps } from "./button";
import { Input as InputField, type InputProps } from "./input";
import { useLocale } from "./provider/context";
import { ScrollArea } from "./scroll-area";
import { Separator as SeparatorLine, type SeparatorProps } from "./separator";
import { Sheet } from "./sheet";
import { Skeleton } from "./skeleton";
import { Tooltip, type TooltipProps } from "./tooltip";

export interface SidebarProviderProps
  extends ComponentPropsWithRef<"div">, SidebarRootContract {
  /**
   * The default open state of the sidebar.
   *
   * @remarks
   *   Ignored when `open` is set. When uncontrolled, the state persisted in
   *   `localStorage` (`sidebar_state`) wins after mount.
   * @defaultValue true
   */
  defaultOpen?: boolean;
  /**
   * Whether to disable the `mod+B` toggle hotkey.
   *
   * @defaultValue false
   */
  disableHotkey?: boolean;
  /**
   * The open state of the sidebar.
   *
   * @remarks
   *   When set, `defaultOpen` is ignored. Pair with `onOpenChange` to handle
   *   updates.
   */
  open?: boolean;
  /**
   * Called when the open state of the sidebar changes.
   *
   * @remarks
   *   Each update also persists the expanded/collapsed state in `localStorage`
   *   under the `sidebar_state` key.
   */
  onOpenChange?: (open: boolean) => void;

  /**
   * Style recipe override.
   *
   * @defaultValue sidebarRecipe
   */
  recipe?: typeof sidebarRecipe;
}

export interface SidebarProps extends ComponentPropsWithRef<"div"> {
  placement?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  className?: string;
}

export interface SidebarContentProps extends ComponentPropsWithRef<"div"> {
  /**
   * Whether to add a scroll fade effect to the sidebar content.
   *
   * @defaultValue false
   */
  scrollFade?: boolean;
}

export interface SidebarMenuButtonProps extends ButtonProps {
  /**
   * Whether the button is active.
   *
   * @defaultValue false
   */
  isActive?: boolean;
  /** The tooltip to display when hovering over the button. */
  tooltip?: string | Omit<TooltipProps, "children">;
}

export interface SidebarMenuActionProps extends HTMLArkProps<"button"> {
  showOnHover?: boolean;
  /**
   * Button style recipe. Defaults to `buttonRecipe` from
   * `@pisagor/recipes/button`.
   *
   * @defaultValue buttonRecipe
   */
  buttonRecipe?: typeof buttonRecipe;
}

export interface SidebarMenuSkeletonProps extends ComponentPropsWithRef<"div"> {
  showIcon?: boolean;
}

export interface SidebarMenuSubButtonProps
  extends HTMLArkProps<"a">, ButtonVariantProps {
  isActive?: boolean;
  /**
   * Button style recipe. Defaults to `buttonRecipe` from
   * `@pisagor/recipes/button`.
   *
   * @defaultValue buttonRecipe
   */
  buttonRecipe?: typeof buttonRecipe;
}

type SidebarRailProps = HTMLArkProps<"button">;

export interface SidebarGroupActionProps extends HTMLArkProps<"button"> {
  /**
   * Button style recipe. Defaults to `buttonRecipe` from
   * `@pisagor/recipes/button`.
   *
   * @defaultValue buttonRecipe
   */
  buttonRecipe?: typeof buttonRecipe;
}

// #region Constants
const SIDEBAR_STORAGE_KEY = "sidebar_state";

const SIDEBAR_WIDTH = "calc(var(--spacing) * 64)";

const SIDEBAR_WIDTH_MOBILE = "calc(var(--spacing) * 72)";

const SIDEBAR_WIDTH_ICON = "calc(var(--spacing) * 12)";

const {
  Context: SidebarStylesContext,
  useSlots,
  withContext,
} = createSlotContext({
  name: "Sidebar",
  recipe: sidebarRecipe,
});

interface State {
  isMobile: boolean;
  open: boolean;
  openMobile: boolean;
  setOpen: (open: boolean) => void;
  setOpenMobile: (open: boolean) => void;
  state: "expanded" | "collapsed";
  toggleSidebar: () => void;
}

const StateContext = createContext<State | undefined>(undefined);
StateContext.displayName = "StateContext";

export type SidebarContextProps = State & {
  /** Slot class recipes from `sidebarRecipe`. */
  slots: ReturnType<typeof sidebarRecipe>;
};

/** Returns the nearest sidebar styles + state. */
export function useSidebar(): SidebarContextProps {
  const slots = useSlots();
  const state = use(StateContext);
  if (state === undefined) {
    throw new Error("useSidebar must be used within StateContext.");
  }

  return { slots, ...state };
}

function SidebarProvider({
  defaultOpen = true,
  disableHotkey = false,
  open: openProp,
  onOpenChange: setOpenProp,
  recipe = sidebarRecipe,
  className,
  style,
  ...rest
}: SidebarProviderProps) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = useState(false);

  const [_open, _setOpen] = useState(defaultOpen);
  const open = openProp ?? _open;

  useEffect(() => {
    if (openProp !== undefined) {
      return;
    }
    const stored = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (stored === "true" || stored === "false") {
      _setOpen(stored === "true");
    }
  }, [openProp]);
  const setOpen = useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(openState));
    },
    [setOpenProp, open],
  );

  const toggleSidebar = useCallback(() => {
    if (isMobile) {
      setOpenMobile((open) => !open);
    } else {
      setOpen((open) => !open);
    }
  }, [isMobile, setOpen]);

  useHotkey({
    action: () => {
      toggleSidebar();
    },
    enabled: !disableHotkey,
    hotkey: "mod+B",
  });

  const state = open ? "expanded" : "collapsed";
  const slots = recipe();

  const stateValue = useMemo<State>(
    () => ({
      isMobile,
      open,
      openMobile,
      setOpen,
      setOpenMobile,
      state,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, toggleSidebar],
  );

  return (
    <SidebarStylesContext value={{ slots, variants: {} as never }}>
      <StateContext value={stateValue}>
        <div
          {...rest}
          className={slots.wrapper({ className })}
          data-sidebar-wrapper=""
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as CSSProperties
          }
        />
      </StateContext>
    </SidebarStylesContext>
  );
}

function Root(props: SidebarProps) {
  const { m } = useLocale();
  const {
    collapsible = "offcanvas",
    placement = "left",
    variant = "sidebar",
    className,
    children,
    ...rest
  } = props;
  const { isMobile, openMobile, setOpenMobile, slots, state } = useSidebar();
  const padded = variant === "floating" || variant === "inset";

  if (collapsible === "none") {
    return (
      <div {...rest} className={slots.root({ className })} data-sidebar-root="">
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet.Root
        onOpenChange={({ open }) => setOpenMobile(open)}
        open={openMobile}
        placement={placement === "left" ? "left" : "right"}
      >
        <Portal>
          <Sheet.Backdrop />

          <Sheet.Positioner>
            <Sheet.Content
              {...rest}
              className={slots.mobile()}
              data-mobile="true"
              data-sidebar="sidebar"
              style={
                {
                  "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
                } as CSSProperties
              }
            >
              <Sheet.Header className={slots.mobileHeader()}>
                <Sheet.Title>{m("sidebar.title")}</Sheet.Title>
                <Sheet.Description>
                  {m("sidebar.description")}
                </Sheet.Description>
              </Sheet.Header>
              <div className={slots.mobileBody()}>{children}</div>
              <Sheet.CloseTrigger
                render={
                  <Button
                    aria-label={m("sheet.close")}
                    className={sheetRecipe().inlineCloseTrigger()}
                    size="icon-sm"
                    variant="ghost"
                  >
                    <XIcon />
                  </Button>
                }
              />
            </Sheet.Content>
          </Sheet.Positioner>
        </Portal>
      </Sheet.Root>
    );
  }

  return (
    <div
      {...rest}
      className={slots.peer({ className })}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-placement={placement}
      data-state={state}
      data-variant={variant}
      data-sidebar-root=""
    >
      <div className={slots.gap({ padded, placement })} data-sidebar-gap="" />
      <div
        className={slots.container({ padded, placement })}
        data-sidebar-container=""
      >
        <div
          className={slots.inner()}
          data-sidebar-inner=""
          data-sidebar="sidebar"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Toggles the sidebar; localized default `aria-label`. Pass your own icon as
 * children.
 */
function Trigger({ onClick, className, ...rest }: ButtonProps) {
  const { m } = useLocale();
  const { slots, toggleSidebar } = useSidebar();

  return (
    <Button
      aria-label={m("sidebar.toggle")}
      size="icon-md"
      variant="ghost"
      {...rest}
      className={slots.trigger({ className })}
      data-sidebar-trigger=""
      data-sidebar="trigger"
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
    />
  );
}

function Rail({ className, ...rest }: SidebarRailProps) {
  const { m } = useLocale();
  const { slots, toggleSidebar } = useSidebar();

  return (
    <ark.button
      aria-label={m("sidebar.toggle")}
      {...rest}
      className={slots.rail({ className })}
      data-sidebar-rail=""
      data-sidebar="rail"
      onClick={toggleSidebar}
      tabIndex={-1}
      title="Toggle sidebar"
      type="button"
    />
  );
}

const Inset = withContext("main", "inset");

function Input({ className, ...rest }: InputProps) {
  const { slots } = useSidebar();

  return (
    <InputField
      {...rest}
      className={slots.input({ className })}
      data-sidebar="input"
    />
  );
}

const Header = withContext("div", {
  slot: "header",
  defaultProps: { "data-sidebar": "header" },
});

const Footer = withContext("div", {
  slot: "footer",
  defaultProps: { "data-sidebar": "footer" },
});

function Separator({ className, ...rest }: SeparatorProps) {
  const { slots } = useSidebar();

  return (
    <SeparatorLine
      {...rest}
      className={slots.separator({ className })}
      data-sidebar-separator=""
      data-sidebar="separator"
    />
  );
}

function Content({
  scrollFade = false,
  className,
  ...rest
}: SidebarContentProps) {
  const { slots } = useSidebar();

  return (
    <ScrollArea className={slots.scrollArea()} scrollFade={scrollFade}>
      <div
        {...rest}
        className={slots.content({ className })}
        data-sidebar-content=""
        data-sidebar="content"
      />
    </ScrollArea>
  );
}

const Group = withContext("div", {
  slot: "group",
  defaultProps: { "data-sidebar": "group" },
});

const GroupLabel = withContext("div", {
  slot: "groupLabel",
  defaultProps: { "data-sidebar": "group-label" },
});

function GroupAction({
  buttonRecipe: buttonRecipeProp = buttonRecipe,
  className,
  ...rest
}: SidebarGroupActionProps) {
  const { slots } = useSidebar();

  return (
    <ark.button
      {...rest}
      className={cn(
        buttonRecipeProp({
          clickEffect: false,
          size: "icon-xs",
          variant: "ghost",
        }).base(),
        slots.groupAction(),
        className,
      )}
      data-sidebar-group-action=""
      data-sidebar="group-action"
      type="button"
    />
  );
}

const GroupContent = withContext("div", {
  slot: "groupContent",
  defaultProps: { "data-sidebar": "group-content" },
});

const Menu = withContext("ul", {
  slot: "menu",
  defaultProps: { "data-sidebar": "menu" },
});

const MenuItem = withContext("li", {
  slot: "menuItem",
  defaultProps: { "data-sidebar": "menu-item" },
});

function MenuButton({
  size = "md",
  variant = "ghost",
  isActive = false,
  tooltip,
  className,
  ...rest
}: SidebarMenuButtonProps) {
  const { isMobile, slots, state } = useSidebar();

  const button = (
    <Button
      {...rest}
      className={slots.menuButton({ className })}
      clickEffect={false}
      data-active={isActive}
      data-sidebar-menu-button=""
      data-sidebar="menu-button"
      data-size={size}
      size={size}
      variant={variant}
    />
  );

  if (!tooltip) {
    return button;
  }

  if (typeof tooltip === "string") {
    tooltip = { content: tooltip };
  }

  return (
    <Tooltip
      {...tooltip}
      contentProps={{
        ...tooltip.contentProps,
        hidden: state !== "collapsed" || isMobile,
      }}
      positioning={{ placement: "right", ...tooltip.positioning }}
    >
      {button}
    </Tooltip>
  );
}

function MenuAction({
  showOnHover = false,
  buttonRecipe: buttonRecipeProp = buttonRecipe,
  className,
  ...rest
}: SidebarMenuActionProps) {
  const { slots } = useSidebar();

  return (
    <ark.button
      {...rest}
      className={cn(
        buttonRecipeProp({
          clickEffect: false,
          size: "icon-xs",
          variant: "ghost",
        }).base(),
        slots.menuAction(),
        showOnHover &&
          "peer-data-[active=true]/menu-button:text-accent-foreground group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0",
        className,
      )}
      data-sidebar-menu-action=""
      data-sidebar="menu-action"
      type="button"
    />
  );
}

const MenuBadge = withContext("div", {
  slot: "menuBadge",
  defaultProps: { "data-sidebar": "menu-badge" },
});

function MenuSkeleton({
  showIcon = false,
  className,
  ...rest
}: SidebarMenuSkeletonProps) {
  const { slots } = useSidebar();

  return (
    <div
      {...rest}
      className={slots.menuSkeleton({ className })}
      data-sidebar-menu-skeleton=""
      data-sidebar="menu-skeleton"
    >
      {!!showIcon && (
        <Skeleton
          className={slots.menuSkeletonIcon()}
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className={slots.menuSkeletonText()}
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": "70%",
          } as CSSProperties
        }
      />
    </div>
  );
}

const MenuSub = withContext("ul", {
  slot: "menuSub",
  defaultProps: { "data-sidebar": "menu-sub" },
});

const MenuSubItem = withContext("li", {
  slot: "menuSubItem",
  defaultProps: { "data-sidebar": "menu-sub-item" },
});

function MenuSubButton({
  size = "md",
  isActive = false,
  buttonRecipe: buttonRecipeProp = buttonRecipe,
  className,
  ...rest
}: SidebarMenuSubButtonProps) {
  const { slots } = useSidebar();

  return (
    <ark.a
      {...rest}
      className={cn(
        buttonRecipeProp({ clickEffect: false, size, variant: "ghost" }).base(),
        slots.menuSubButton(),
        className,
      )}
      data-active={isActive}
      data-sidebar-menu-sub-button=""
      data-sidebar="menu-sub-button"
      data-size={size}
    />
  );
}
// #endregion

// #region Display Names
SidebarProvider.displayName = "Sidebar.Provider";
Root.displayName = "Sidebar";
Trigger.displayName = "Sidebar.Trigger";
Rail.displayName = "Sidebar.Rail";
Inset.displayName = "Sidebar.Inset";
Input.displayName = "Sidebar.Input";
Header.displayName = "Sidebar.Header";
Footer.displayName = "Sidebar.Footer";
Separator.displayName = "Sidebar.Separator";
Content.displayName = "Sidebar.Content";
Group.displayName = "Sidebar.Group";
GroupLabel.displayName = "Sidebar.GroupLabel";
GroupAction.displayName = "Sidebar.GroupAction";
GroupContent.displayName = "Sidebar.GroupContent";
Menu.displayName = "Sidebar.Menu";
MenuItem.displayName = "Sidebar.MenuItem";
MenuButton.displayName = "Sidebar.MenuButton";
MenuAction.displayName = "Sidebar.MenuAction";
MenuBadge.displayName = "Sidebar.MenuBadge";
MenuSkeleton.displayName = "Sidebar.MenuSkeleton";
MenuSub.displayName = "Sidebar.MenuSub";
MenuSubItem.displayName = "Sidebar.MenuSubItem";
MenuSubButton.displayName = "Sidebar.MenuSubButton";
// #endregion

export const Sidebar = Object.assign(Root, {
  Content,
  Footer,
  Group,
  GroupAction,
  GroupContent,
  GroupLabel,
  Header,
  Input,
  Inset,
  Menu,
  MenuAction,
  MenuBadge,
  MenuButton,
  MenuItem,
  MenuSkeleton,
  MenuSub,
  MenuSubButton,
  MenuSubItem,
  Provider: SidebarProvider,
  Rail,
  Separator,
  Trigger,
});

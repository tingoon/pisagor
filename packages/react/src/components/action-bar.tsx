import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import { Portal } from "@ark-ui/react/portal";
import { Presence } from "@ark-ui/react/presence";
import { useHotkey } from "@ark-ui/react/hotkeys";
import { useUncontrolled } from "@mantine/hooks";
import { XIcon } from "@phosphor-icons/react";
import type {
  ActionBarActionItem as BaseActionBarActionItem,
  ActionBarRootContract,
  ActionBarContract,
  ActionBarValueContract,
} from "@pisagor/contracts";
import { actionBarRecipe } from "@pisagor/recipes";
import type {
  ComponentProps,
  ComponentPropsWithRef,
  MouseEvent,
  ReactElement,
  ReactNode,
} from "react";
import { createContext, use, useCallback, useMemo } from "react";
import { createSlotContext } from "../utils";
import { Badge, type BadgeProps } from "./badge";
import { Button } from "./button";
import { useLocale } from "./provider/context";
import {
  Separator as SeparatorPrimitive,
  type SeparatorProps,
} from "./separator";

interface ActionItem extends Omit<BaseActionBarActionItem, "icon" | "label"> {
  icon?: ReactNode;
  label: string;
  onClick: () => void;
}

export interface ActionBarRootProps
  extends
    Pick<StateValue, "lazyMount" | "unmountOnExit">,
    ActionBarRootContract {
  children?: ReactNode;
  /**
   * Style recipe override.
   *
   * @defaultValue actionBarRecipe
   */
  recipe?: typeof actionBarRecipe;
  /**
   * Whether to close the action bar when the Escape key is pressed.
   *
   * @defaultValue true
   */
  closeOnEscape?: boolean;
  /**
   * The default open state of the action bar.
   *
   * @remarks
   *   Ignored when `open` is set.
   */
  defaultOpen?: boolean;
  /**
   * The open state of the action bar.
   *
   * @remarks
   *   When set, `defaultOpen` is ignored. Pair with `onOpenChange` to handle
   *   updates.
   */
  open?: boolean;
  /** Placement and gutter of the action bar. */
  positioning?: StateValue["positioning"];
  /** The function to call when the open state of the action bar changes. */
  onOpenChange?: (open: boolean) => void;
}

type ActionBarTriggerProps = HTMLArkProps<"button">;

export type ActionBarSeparatorProps = SeparatorProps;

type ActionBarCloseProps = HTMLArkProps<"button">;

export interface ActionBarValueProps
  extends BadgeProps, ActionBarValueContract {
  count: number;
  label?: string;
}

// #region Constants
const defaultPositioning = { gutter: "16px", placement: "bottom" } as const;

const {
  Context: ActionBarStylesContext,
  useSlots,
  useVariants,
  withContext,
} = createSlotContext({
  name: "ActionBar",
  recipe: actionBarRecipe,
});

interface Positioning {
  /**
   * The gutter from the edge in pixels.
   *
   * @defaultValue "16px"
   */
  gutter?: string;
  /**
   * The placement of the action bar.
   *
   * @defaultValue "bottom"
   */
  placement?: "bottom" | "bottom-start" | "bottom-end";
}

interface StateValue {
  /** The open state of the action bar */
  isOpen?: boolean;
  /** Whether to lazy mount the action bar */
  lazyMount?: boolean;
  /** The function to call when the action bar is closed */
  onClose?: () => void;
  /** The function to call when the action bar is opened */
  onOpen?: () => void;
  /** The positioning of the action bar. */
  positioning: Positioning;
  /** Whether to unmount on exit */
  unmountOnExit?: boolean;
}

const StateContext = createContext<StateValue | undefined>(undefined);

function useActionBarState() {
  const state = use(StateContext);
  if (state === undefined) {
    throw new Error("useActionBar must be used within ActionBarContext.");
  }

  return state;
}

function useActionBar() {
  return { slots: useSlots(), variants: useVariants(), ...useActionBarState() };
}

function Root({
  closeOnEscape = true,
  defaultOpen = false,
  lazyMount,
  open,
  positioning: positioningProp,
  unmountOnExit,
  children,
  onOpenChange,
  recipe = actionBarRecipe,
}: ActionBarRootProps) {
  const [isOpen, setOpen] = useUncontrolled({
    defaultValue: defaultOpen,
    finalValue: false,
    onChange: onOpenChange,
    value: open,
  });

  const handleClose = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const handleOpen = useCallback(() => {
    setOpen(true);
  }, [setOpen]);

  useHotkey({
    action: (event) => {
      if (event.defaultPrevented) {
        return;
      }

      handleClose();
    },
    enabled: isOpen && closeOnEscape,
    hotkey: "Escape",
  });

  const positioning = useMemo(
    () => ({
      ...defaultPositioning,
      ...positioningProp,
    }),
    [positioningProp],
  );

  const slots = useMemo(
    () =>
      recipe({
        placement: positioning.placement,
      }),
    [positioning.placement, recipe],
  );

  const state = useMemo(
    () => ({
      isOpen,
      lazyMount,
      onClose: handleClose,
      onOpen: handleOpen,
      positioning,
      unmountOnExit,
    }),
    [handleClose, handleOpen, isOpen, lazyMount, positioning, unmountOnExit],
  );

  return (
    <ActionBarStylesContext
      value={{
        slots,
        variants: { placement: positioning.placement } as never,
      }}
    >
      <StateContext value={state}>{children}</StateContext>
    </ActionBarStylesContext>
  );
}

function Trigger({ className, onClick, ...rest }: ActionBarTriggerProps) {
  const { onOpen, isOpen, slots } = useActionBar();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onOpen?.();
    onClick?.(event);
  };

  return (
    <ark.button
      {...rest}
      aria-expanded={isOpen}
      className={slots.trigger({ className })}
      data-action-bar-trigger=""
      data-state={isOpen ? "open" : "closed"}
      onClick={handleClick}
      type="button"
    />
  );
}

function Positioner({
  className,
  style,
  ...rest
}: ComponentPropsWithRef<"div">) {
  const { isOpen, lazyMount, unmountOnExit, positioning, slots } =
    useActionBar();

  return (
    <Presence
      lazyMount={lazyMount}
      present={isOpen}
      unmountOnExit={unmountOnExit}
      render={
        <div
          {...rest}
          className={slots.positioner({ className })}
          data-placement={positioning.placement}
          style={{ "--gutter": positioning.gutter, ...style }}
          data-action-bar-positioner=""
        />
      }
    />
  );
}

function Content({ className, ...rest }: ComponentPropsWithRef<"div">) {
  const slots = useSlots();

  return (
    <div
      role="toolbar"
      {...rest}
      className={slots.content({ className })}
      data-action-bar-content=""
    />
  );
}

function Separator({ className, ...rest }: ActionBarSeparatorProps) {
  const slots = useSlots();

  return (
    <SeparatorPrimitive
      {...rest}
      className={slots.separator({ className })}
      data-action-bar-separator=""
      orientation="vertical"
    />
  );
}

function Close({ onClick, className, ...rest }: ActionBarCloseProps) {
  const { m } = useLocale();
  const { onClose, isOpen, slots } = useActionBar();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClose?.();
    onClick?.(event);
  };

  return (
    <ark.button
      aria-label={m("actionBar.close")}
      {...rest}
      className={slots.close({ className })}
      data-action-bar-close=""
      data-state={isOpen ? "open" : "closed"}
      onClick={handleClick}
      type="button"
    />
  );
}

function Value({
  count = 0,
  children,
  label,
  className,
  ...rest
}: ActionBarValueProps) {
  const slots = useSlots();

  return (
    <Badge
      {...rest}
      className={slots.value({ className })}
      data-action-bar-value=""
      variant="secondary"
    >
      {children ?? label ?? count}
    </Badge>
  );
}

const Body = withContext("div", "body");
// #endregion

// #region Shorthand
export interface ActionBarProps
  extends Omit<ActionBarRootProps, "children">, ActionBarContract {
  /** Action buttons built from data, rendered in the body. */
  actions?: ActionItem[];
  /** Extra toolbar content, rendered in the body after `actions`. */
  children?: ReactNode;
  /** Selected item count shown at the start of the bar. */
  count?: number;
  /**
   * Whether to show the close button.
   *
   * @defaultValue true
   */
  showCloseButton?: boolean;
  /** Element that opens the bar. */
  trigger?: ReactElement;
}

function ActionBarShorthand({
  actions,
  children,
  count,
  showCloseButton = true,
  trigger,
  ...rest
}: ActionBarProps) {
  const hasActions = actions !== undefined && actions.length > 0;
  const hasBody = hasActions || children !== undefined;

  return (
    <Root {...rest}>
      {trigger !== undefined && <Trigger render={trigger} />}

      <Portal>
        <Positioner>
          <Content>
            {count !== undefined && <Value count={count} />}

            {count !== undefined && hasBody && <Separator />}

            {hasBody && (
              <Body>
                {actions?.map((action) => (
                  <Button
                    disabled={action.disabled}
                    key={action.id ?? action.label}
                    onClick={action.onClick}
                    size="sm"
                    variant="ghost"
                  >
                    {action.icon}
                    {action.label}
                  </Button>
                ))}

                {children}
              </Body>
            )}

            {showCloseButton && hasBody && <Separator />}

            {showCloseButton && (
              <Close>
                <XIcon aria-hidden />
              </Close>
            )}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

// #region Display Names
Root.displayName = "ActionBar.Root";
Trigger.displayName = "ActionBar.Trigger";
Positioner.displayName = "ActionBar.Positioner";
Content.displayName = "ActionBar.Content";
Separator.displayName = "ActionBar.Separator";
Close.displayName = "ActionBar.Close";
Value.displayName = "ActionBar.Value";
// #endregion

export const ActionBar = Object.assign(ActionBarShorthand, {
  Body,
  Close,
  Content,
  Positioner,
  Root,
  Separator,
  Trigger,
  Value,
});

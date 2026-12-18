import type { ToastRootContract } from "@pisagor/contracts";
import { Portal } from "@ark-ui/react/portal";
import {
  Toast as ArkToast,
  Toaster as ArkToaster,
  createToaster,
} from "@ark-ui/react/toast";
import type { CreateToasterReturn } from "@ark-ui/react/toast";
import {
  CheckCircleIcon,
  InfoIcon,
  WarningCircleIcon,
  WarningIcon,
  XIcon,
} from "@phosphor-icons/react";
import { toastItemRecipe, toastRecipe } from "@pisagor/recipes";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { useLocale } from "./provider/context";
import { Spinner } from "./spinner";

export type ToasterRootProps = Omit<
  ComponentProps<typeof ArkToaster>,
  "toaster" | "children"
> & {
  recipe?: typeof toastRecipe & ToastRootContract;
};

export interface ToasterProps extends ToasterRootProps {
  /** Toaster instance */
  toaster?: CreateToasterReturn<ReactNode>;
}

export interface ToastItemProps extends ComponentProps<typeof ItemRoot> {
  /** Extra props forwarded to the toast actions container element */
  actionsProps?: Omit<ComponentProps<"div">, "className">;
  /** Extra props forwarded to the toast action trigger element */
  actionTriggerProps?: Omit<
    ArkToast.ActionTriggerProps,
    "asChild" | "children" | "className" | "onClick" | "render"
  >;
  /** Extra props forwarded to the toast close trigger element */
  closeTriggerProps?: Omit<
    ArkToast.CloseTriggerProps,
    "asChild" | "children" | "className" | "render"
  >;
  /** Extra props forwarded to the toast description element */
  descriptionProps?: Omit<ArkToast.DescriptionProps, "children" | "className">;
  /** Extra props forwarded to the toast icon wrapper element */
  iconProps?: Omit<ComponentProps<"div">, "className">;
  /** Extra props forwarded to the toast title element */
  titleProps?: Omit<ArkToast.TitleProps, "children" | "className">;
  /** The toast item data */
  toast: ArkToast.Options;
}

// #region Anatomy
const { useClassNames, useSlots, withProvider } = createSlotContext({
  name: "Toast",
  recipe: toastItemRecipe,
});

export const toast = createToaster({
  max: 3,
  overlap: true,
  placement: "bottom-end",
});

function ToasterRoot({
  toaster: toasterInstance = toast,
  recipe = toastRecipe,
  className,
  style,
  ...rest
}: ToasterProps) {
  return (
    <Portal>
      <ArkToaster
        {...rest}
        className={recipe({ className })}
        style={
          { "--width": "calc(var(--spacing) * 89)", ...style } as CSSProperties
        }
        toaster={toasterInstance}
      >
        {(toastItem) => <Item toast={toastItem} />}
      </ArkToaster>
    </Portal>
  );
}

const TOAST_ICONS = {
  error: <WarningCircleIcon />,
  info: <InfoIcon />,
  loading: <Spinner />,
  success: <CheckCircleIcon />,
  warning: <WarningIcon />,
} as const;

const ItemRoot = withProvider(ArkToast.Root, {
  slot: "item",
  name: "Item",
});

function ItemContent({
  actionsProps,
  actionTriggerProps,
  closeTriggerProps,
  descriptionProps,
  iconProps,
  titleProps,
  toast: toastData,
}: Omit<ToastItemProps, keyof ComponentProps<typeof ItemRoot> | "classNames"> &
  Pick<ToastItemProps, "toast">) {
  const { m } = useLocale();
  const classNames = useClassNames();
  const slots = useSlots();
  const ToastIcon = toastData.type
    ? TOAST_ICONS[toastData.type as keyof typeof TOAST_ICONS]
    : null;
  const isNotClosable = toastData.closable === false;

  return (
    <>
      <div className={slots.content({ className: classNames?.content })}>
        <div
          {...iconProps}
          className={slots.icon({ className: classNames?.icon })}
          data-toast-icon=""
        >
          {ToastIcon}
        </div>

        <div className={slots.body({ className: classNames?.body })}>
          <ArkToast.Title
            {...titleProps}
            className={slots.title({ className: classNames?.title })}
          >
            {toastData.title}
          </ArkToast.Title>

          {toastData.description && (
            <ArkToast.Description
              {...descriptionProps}
              className={slots.description({
                className: classNames?.description,
              })}
            >
              {toastData.description}
            </ArkToast.Description>
          )}
        </div>
      </div>

      <div
        {...actionsProps}
        className={slots.actions({ className: classNames?.actions })}
      >
        {toastData.action && (
          <ArkToast.ActionTrigger
            {...actionTriggerProps}
            onClick={toastData.action.onClick}
            render={
              <Button size="sm" variant="secondary">
                {toastData.action.label}
              </Button>
            }
          />
        )}

        {!isNotClosable && (
          <ArkToast.CloseTrigger
            {...closeTriggerProps}
            render={
              <Button
                aria-label={m("toast.close")}
                className={slots.close({ className: classNames?.close })}
                size="icon-xs"
                variant="ghost"
              >
                <XIcon />
              </Button>
            }
          />
        )}
      </div>
    </>
  );
}

function Item({
  actionsProps,
  actionTriggerProps,
  closeTriggerProps,
  descriptionProps,
  iconProps,
  titleProps,
  toast: toastData,
  className,
  ...rest
}: ToastItemProps) {
  return (
    <ItemRoot {...rest} className={className}>
      <ItemContent
        actionsProps={actionsProps}
        actionTriggerProps={actionTriggerProps}
        closeTriggerProps={closeTriggerProps}
        descriptionProps={descriptionProps}
        iconProps={iconProps}
        titleProps={titleProps}
        toast={toastData}
      />
    </ItemRoot>
  );
}
// #endregion

// #region Display Names
ToasterRoot.displayName = "Toaster";
Item.displayName = "Toaster.Item";

// #endregion

export const Toaster = Object.assign(ToasterRoot, {
  Item,
});

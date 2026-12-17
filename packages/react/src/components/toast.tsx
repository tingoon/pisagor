import { Portal } from "@ark-ui/react/portal";
import {
  Toast as ArkToast,
  Toaster as ArkToaster,
  createToaster,
} from "@ark-ui/react/toast";
import type {
  CreateToasterReturn,
  ToastActionTriggerProps,
  ToastCloseTriggerProps,
  ToastDescriptionProps,
  ToastRootProps,
  ToastTitleProps,
  ToasterProps as ToasterPrimitiveProps,
} from "@ark-ui/react/toast";
import {
  CheckCircleIcon,
  InfoIcon,
  WarningCircleIcon,
  WarningIcon,
  XIcon,
} from "@phosphor-icons/react";
import type {
  ToastItemContract,
  ToastItemRootContract,
  ToastRootContract,
} from "@pisagor/contracts";
import { toastItemRecipe, toastRecipe } from "@pisagor/recipes";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";
import { Spinner } from "./spinner";

// #region Context
const { useSlots, withProvider } = createSlotContext({
  name: "Toast",
  recipe: toastItemRecipe,
});
// #endregion

// #region Types
export type ToasterRootProps = Omit<
  ToasterPrimitiveProps,
  "toaster" | "children"
> &
  ToastRootContract;

export interface ToasterProps extends ToasterRootProps {
  /** Toaster instance */
  toaster?: CreateToasterReturn<ReactNode>;
}

export type ToastItemRootProps = ToastRootProps & ToastItemRootContract;

export interface ToastItemProps extends ToastItemRootProps, ToastItemContract {
  /** Extra props forwarded to the toast actions container element */
  actionsProps?: Omit<ComponentProps<"div">, "className">;
  /** Extra props forwarded to the toast action trigger element */
  actionTriggerProps?: Omit<
    ToastActionTriggerProps,
    "asChild" | "children" | "className" | "onClick" | "render"
  >;
  /** Extra props forwarded to the toast close trigger element */
  closeTriggerProps?: Omit<
    ToastCloseTriggerProps,
    "asChild" | "children" | "className" | "render"
  >;
  /** Extra props forwarded to the toast description element */
  descriptionProps?: Omit<ToastDescriptionProps, "children" | "className">;
  /** Extra props forwarded to the toast icon wrapper element */
  iconProps?: Omit<ComponentProps<"div">, "className">;
  /** Extra props forwarded to the toast title element */
  titleProps?: Omit<ToastTitleProps, "children" | "className">;
  /** The toast item data */
  toast: ArkToast.Options;
}
// #endregion

// #region Anatomy
export const toast = createToaster({
  max: 3,
  overlap: true,
  placement: "bottom-end",
});

export function ToasterRoot({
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
        {(toastItem) => <ToastItem toast={toastItem} />}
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

const ToastItemRoot = withProvider(ArkToast.Root, {
  slot: "root",
  name: "Item",
});

function ToastItemContent({
  actionsProps,
  actionTriggerProps,
  closeTriggerProps,
  descriptionProps,
  iconProps,
  titleProps,
  toast: toastData,
  classNames,
}: Omit<ToastItemProps, keyof ToastItemRootProps> &
  Pick<ToastItemProps, "toast" | "classNames">) {
  const { m } = useLocale();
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
          data-part="icon"
          data-scope="toast"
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

export function ToastItem({
  actionsProps,
  actionTriggerProps,
  closeTriggerProps,
  descriptionProps,
  iconProps,
  titleProps,
  toast: toastData,
  className,
  classNames,
  ...rest
}: ToastItemProps) {
  return (
    <ToastItemRoot {...rest} className={className}>
      <ToastItemContent
        actionsProps={actionsProps}
        actionTriggerProps={actionTriggerProps}
        classNames={classNames}
        closeTriggerProps={closeTriggerProps}
        descriptionProps={descriptionProps}
        iconProps={iconProps}
        titleProps={titleProps}
        toast={toastData}
      />
    </ToastItemRoot>
  );
}
// #endregion

// #region Display Names
ToasterRoot.displayName = "Toaster";
ToastItem.displayName = "Toaster.Item";

// #endregion

export type {
  ToastActionTriggerProps,
  ToastCloseTriggerProps,
  ToastDescriptionProps,
  ToastTitleProps,
} from "@ark-ui/react/toast";

export const Toaster = Object.assign(ToasterRoot, {
  Item: ToastItem,
});

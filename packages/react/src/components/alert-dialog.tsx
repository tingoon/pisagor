import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import type {
  DialogCloseTriggerProps,
  DialogRootProps as DialogRootPrimitiveProps,
} from "@ark-ui/react/dialog";
import { XIcon } from "@phosphor-icons/react";
import type {
  AlertDialogContract,
  AlertDialogRootContract,
} from "@pisagor/contracts";
import { alertDialogRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef, ReactNode, ReactElement } from "react";
import { createSlotContext } from "../internal";
import { Button, type ButtonProps } from "./button";
import { useLocale } from "./provider/context";
import { ScrollArea } from "./scroll-area";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "AlertDialog",
  recipe: alertDialogRecipe,
});
// #endregion

// #region Types
export type AlertDialogRootProps = DialogRootPrimitiveProps &
  AlertDialogRootContract;

export type AlertDialogHeaderProps = ComponentPropsWithRef<"div">;

export type AlertDialogBodyProps = ComponentPropsWithRef<"div">;

export type AlertDialogFooterProps = ComponentPropsWithRef<"div">;

export interface AlertDialogActionProps
  extends DialogCloseTriggerProps, Omit<ButtonProps, "variant"> {
  /**
   * The variant of the action button
   *
   * @defaultValue "default"
   */
  variant?: "default" | "destructive";
}

export type AlertDialogCancelProps = DialogCloseTriggerProps &
  Omit<ButtonProps, "variant">;

export interface AlertDialogProps
  extends
    Omit<AlertDialogRootProps, "title">,
    Omit<AlertDialogContract, "actions" | "description" | "title" | "trigger"> {
  /** Footer action area. */
  actions?: ReactNode;
  /** Supporting copy in the header. */
  description?: ReactNode;
  /**
   * Whether to add a fade effect to the body scroll area.
   *
   * @defaultValue false
   */
  scrollFade?: boolean;
  /**
   * Whether to show a close button at the top end corner.
   *
   * @defaultValue false
   */
  showCloseButton?: boolean;
  /** Alert dialog title. */
  title?: ReactNode;
  /** Trigger content that opens the alert dialog. */
  trigger?: ReactNode;
}
// #endregion

// #region Anatomy
const Root = withProvider(ArkDialog.Root, {
  slot: "root",
  defaultProps: { role: "alertdialog" },
});

// Zag looks triggers up by `[data-scope="dialog"]`, so keep the Ark scope.
const Trigger = withContext(ArkDialog.Trigger, {
  slot: "trigger",
  defaultProps: { "data-scope": "dialog" },
});

const Backdrop = withContext(ArkDialog.Backdrop, "backdrop");

const Positioner = withContext(ArkDialog.Positioner, "positioner");

const Content = withContext(ArkDialog.Content, "content");

const Header = withContext("div", "header");

const Title = withContext(ArkDialog.Title, "title");

const Description = withContext(ArkDialog.Description, "description");

const Body = withContext("div", "body");

const Footer = withContext("div", "footer");

const CloseTrigger = withContext(ArkDialog.CloseTrigger, "closeTrigger");

/** Corner close button placement used by the shorthand. */
const InlineCloseTrigger = withContext(ArkDialog.CloseTrigger, {
  slot: "inline",
  name: "CloseTrigger",
});

/** Confirming action: a close trigger rendered as a `Button`. */
function Action({ variant = "default", ...rest }: AlertDialogActionProps) {
  return <CloseTrigger render={<Button {...rest} variant={variant} />} />;
}

/** Dismissing action: a close trigger rendered as an outline `Button`. */
function Cancel(props: AlertDialogCancelProps) {
  return <CloseTrigger render={<Button {...props} variant="outline" />} />;
}
// #endregion

// #region Shorthand
export function AlertDialogShorthand({
  actions,
  children,
  classNames,
  description,
  modal = true,
  scrollFade = false,
  showCloseButton = false,
  title,
  trigger,
  ...rest
}: AlertDialogProps) {
  const { m } = useLocale();
  const hasHeader = title !== undefined || description !== undefined;

  return (
    <Root {...rest} modal={modal}>
      {trigger !== undefined && (
        <Trigger
          className={classNames?.trigger}
          render={trigger as ReactElement}
        />
      )}

      <Portal>
        {modal && <Backdrop className={classNames?.backdrop} />}

        <Positioner className={classNames?.positioner}>
          <Content className={classNames?.content}>
            {hasHeader && (
              <Header className={classNames?.header}>
                {title !== undefined && (
                  <Title className={classNames?.title}>{title}</Title>
                )}

                {description !== undefined && (
                  <Description className={classNames?.description}>
                    {description}
                  </Description>
                )}
              </Header>
            )}

            {children !== undefined && (
              <ScrollArea scrollFade={scrollFade}>
                <Body className={classNames?.body}>{children}</Body>
              </ScrollArea>
            )}

            {actions !== undefined && (
              <Footer className={classNames?.footer}>{actions}</Footer>
            )}

            {showCloseButton && (
              <InlineCloseTrigger
                className={classNames?.inline}
                render={
                  <Button
                    aria-label={m("dialog.close")}
                    size="icon-sm"
                    variant="ghost"
                  >
                    <XIcon />
                  </Button>
                }
              />
            )}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

// #region Display Names
Action.displayName = "AlertDialog.Action";
Cancel.displayName = "AlertDialog.Cancel";
// #endregion

export type {
  DialogBackdropProps as AlertDialogBackdropProps,
  DialogCloseTriggerProps as AlertDialogCloseTriggerProps,
  DialogContentProps as AlertDialogContentProps,
  DialogDescriptionProps as AlertDialogDescriptionProps,
  DialogPositionerProps as AlertDialogPositionerProps,
  DialogTitleProps as AlertDialogTitleProps,
  DialogTriggerProps as AlertDialogTriggerProps,
} from "@ark-ui/react/dialog";

export const AlertDialog = Object.assign(AlertDialogShorthand, {
  Action,
  Backdrop,
  Body,
  Cancel,
  CloseTrigger,
  Content,
  Description,
  Footer,
  Header,
  Positioner,
  Root,
  Title,
  Trigger,
});

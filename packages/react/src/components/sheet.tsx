import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import type {
  DialogContentProps,
  DialogPositionerProps,
  DialogRootProps,
} from "@ark-ui/react/dialog";
import { XIcon } from "@phosphor-icons/react";
import type { SheetContract, SheetRootContract } from "@pisagor/contracts";
import { sheetRecipe } from "@pisagor/recipes";
import type { ReactNode, ReactElement } from "react";
import { createSlotContext } from "../internal";
import { Button } from "./button";
import type { DialogBodyProps, DialogFooterProps } from "./dialog";
import { Dialog } from "./dialog";
import { useLocale } from "./provider/context";
import { ScrollArea } from "./scroll-area";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Sheet",
  recipe: sheetRecipe,
});
// #endregion

// #region Types
export type SheetRootProps = DialogRootProps & SheetRootContract;

export type SheetPositionerProps = DialogPositionerProps;

export type SheetContentProps = DialogContentProps;

export type SheetBodyProps = DialogBodyProps;

export type SheetFooterProps = DialogFooterProps;

export interface SheetProps extends SheetRootProps, SheetContract {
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
   * @defaultValue true
   */
  showCloseButton?: boolean;
  /** Sheet title. */
  title?: ReactNode;
  /** Trigger content that opens the sheet. */
  trigger?: ReactNode;
}

export type {
  DialogBackdropProps as SheetBackdropProps,
  DialogCloseTriggerProps as SheetCloseTriggerProps,
  DialogDescriptionProps as SheetDescriptionProps,
  DialogHeaderProps as SheetHeaderProps,
  DialogTitleProps as SheetTitleProps,
  DialogTriggerProps as SheetTriggerProps,
} from "./dialog";
// #endregion

// #region Anatomy
// Sheet is a Dialog with edge placement: the root also opens Dialog's styles
// context, so shared parts (header, title, …) are Dialog's own and the
// sheet-specific slots layer on top of them.
const Root = withProvider(Dialog.Root, "root");

const Positioner = withContext(ArkDialog.Positioner, {
  slot: "positioner",
  defaultProps: { "data-scope": "dialog" },
});

const Content = withContext(ArkDialog.Content, {
  slot: "content",
  defaultProps: { "data-scope": "dialog" },
});

const Body = withContext(Dialog.Body, "body");

const Footer = withContext(Dialog.Footer, "footer");

/** Corner close button placement used by the shorthand. */
const InlineCloseTrigger = withContext(ArkDialog.CloseTrigger, {
  slot: "inline",
  name: "CloseTrigger",
  defaultProps: { "data-scope": "dialog" },
});
// #endregion

// #region Shorthand
export function SheetShorthand({
  actions,
  children,
  classNames,
  description,
  modal = true,
  scrollFade = false,
  showCloseButton = true,
  title,
  trigger,
  ...rest
}: SheetProps) {
  const { m } = useLocale();
  const hasHeader = title !== undefined || description !== undefined;

  return (
    <Root {...rest} modal={modal}>
      {trigger !== undefined && (
        <Dialog.Trigger render={trigger as ReactElement} />
      )}

      <Portal>
        {modal && <Dialog.Backdrop />}

        <Positioner className={classNames?.positioner}>
          <Content className={classNames?.content}>
            {hasHeader && (
              <Dialog.Header>
                {title !== undefined && <Dialog.Title>{title}</Dialog.Title>}

                {description !== undefined && (
                  <Dialog.Description>{description}</Dialog.Description>
                )}
              </Dialog.Header>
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
                    aria-label={m("sheet.close")}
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

export const Sheet = Object.assign(SheetShorthand, {
  Backdrop: Dialog.Backdrop,
  Body,
  CloseTrigger: Dialog.CloseTrigger,
  Content,
  Description: Dialog.Description,
  Footer,
  Header: Dialog.Header,
  Positioner,
  Root,
  Title: Dialog.Title,
  Trigger: Dialog.Trigger,
});

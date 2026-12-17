import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import type { DialogRootProps as DialogRootPrimitiveProps } from "@ark-ui/react/dialog";
import { XIcon } from "@phosphor-icons/react";
import type { DialogContract, DialogRootContract } from "@pisagor/contracts";
import { dialogRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef, ReactNode, ReactElement } from "react";
import { createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";
import { ScrollArea } from "./scroll-area";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Dialog",
  recipe: dialogRecipe,
});
// #endregion

// #region Types
export type DialogRootProps = DialogRootPrimitiveProps & DialogRootContract;

export type DialogHeaderProps = ComponentPropsWithRef<"div">;

export type DialogBodyProps = ComponentPropsWithRef<"div">;

export type DialogFooterProps = ComponentPropsWithRef<"div">;

export interface DialogProps
  extends
    Omit<DialogRootProps, "title">,
    Omit<DialogContract, "actions" | "description" | "title" | "trigger"> {
  actions?: ReactNode;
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
  title?: ReactNode;
  trigger?: ReactNode;
}
// #endregion

// #region Anatomy
const Root = withProvider(ArkDialog.Root, "root");

const Trigger = withContext(ArkDialog.Trigger, "trigger");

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
// #endregion

// #region Shorthand
export function DialogShorthand({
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
}: DialogProps) {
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

export type {
  DialogBackdropProps,
  DialogCloseTriggerProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogPositionerProps,
  DialogTitleProps,
  DialogTriggerProps,
} from "@ark-ui/react/dialog";

export const Dialog = Object.assign(DialogShorthand, {
  Backdrop,
  Body,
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

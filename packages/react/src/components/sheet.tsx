import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import { XIcon } from "@phosphor-icons/react";
import { sheetRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode, ReactElement } from "react";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { Dialog } from "./dialog";
import { useLocale } from "./provider/context";
import { ScrollArea } from "./scroll-area";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Sheet",
  recipe: sheetRecipe,
});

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
  slot: "inlineCloseTrigger",
  name: "InlineCloseTrigger",
  defaultProps: { "data-scope": "dialog" },
});
// #endregion

// #region Shorthand
export interface SheetProps extends ComponentProps<typeof Root> {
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
  trigger?: ReactElement;
}

function SheetShorthand({
  actions,
  children,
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
      {trigger !== undefined && <Dialog.Trigger render={trigger} />}

      <Portal>
        {modal && <Dialog.Backdrop />}

        <Positioner>
          <Content>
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
                <Body>{children}</Body>
              </ScrollArea>
            )}

            {actions !== undefined && <Footer>{actions}</Footer>}

            {showCloseButton && (
              <InlineCloseTrigger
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

import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import { XIcon } from "@phosphor-icons/react";
import type { DialogContract } from "@pisagor/contracts";
import { dialogRecipe } from "@pisagor/recipes";
import type {
  ComponentProps,
  ComponentPropsWithRef,
  ReactNode,
  ReactElement,
} from "react";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { useLocale } from "./provider/context";
import { ScrollArea } from "./scroll-area";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Dialog",
  recipe: dialogRecipe,
});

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
  slot: "inlineCloseTrigger",
  name: "InlineCloseTrigger",
});
// #endregion

// #region Shorthand
export interface DialogProps
  extends
    Omit<ComponentProps<typeof Root>, "title">,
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
  trigger?: ReactElement;
}

function DialogShorthand({
  actions,
  children,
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
      {trigger !== undefined && <Trigger render={trigger} />}

      <Portal>
        {modal && <Backdrop />}

        <Positioner>
          <Content>
            {hasHeader && (
              <Header>
                {title !== undefined && <Title>{title}</Title>}

                {description !== undefined && (
                  <Description>{description}</Description>
                )}
              </Header>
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

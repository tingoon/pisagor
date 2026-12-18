import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import { XIcon } from "@phosphor-icons/react";
import type { AlertDialogContract } from "@pisagor/contracts";
import { alertDialogRecipe } from "@pisagor/recipes";
import type {
  ComponentProps,
  ComponentPropsWithRef,
  ReactNode,
  ReactElement,
} from "react";
import { createSlotContext } from "../utils";
import { Button, type ButtonProps } from "./button";
import { useLocale } from "./provider/context";
import { ScrollArea } from "./scroll-area";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "AlertDialog",
  recipe: alertDialogRecipe,
});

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
  slot: "inlineCloseTrigger",
  name: "InlineCloseTrigger",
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

export interface AlertDialogActionProps
  extends ArkDialog.CloseTriggerProps, Omit<ButtonProps, "variant"> {
  /**
   * The variant of the action button
   *
   * @defaultValue "default"
   */
  variant?: "default" | "destructive";
}

export type AlertDialogCancelProps = ArkDialog.CloseTriggerProps &
  Omit<ButtonProps, "variant">;

// #region Shorthand
export interface AlertDialogProps
  extends
    Omit<ComponentProps<typeof Root>, "title">,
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
  trigger?: ReactElement;
}

function AlertDialogShorthand({
  actions,
  children,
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

// #region Display Names
Action.displayName = "AlertDialog.Action";
Cancel.displayName = "AlertDialog.Cancel";
// #endregion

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

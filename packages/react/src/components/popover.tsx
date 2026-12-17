import { Popover as ArkPopover } from "@ark-ui/react/popover";
import { Portal } from "@ark-ui/react/portal";
import type { PopoverRootProps as PopoverRootPrimitiveProps } from "@ark-ui/react/popover";
import { XIcon } from "@phosphor-icons/react";
import type { PopoverContract, PopoverRootContract } from "@pisagor/contracts";
import { popoverRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type {
  ComponentPropsWithRef,
  CSSProperties,
  ReactElement,
  ReactNode,
} from "react";
import { createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";
import { ScrollArea } from "./scroll-area";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Popover",
  recipe: popoverRecipe,
});
// #endregion

// #region Types
export type PopoverRootProps = PopoverRootPrimitiveProps & PopoverRootContract;

export type PopoverHeaderProps = ComponentPropsWithRef<"div">;

export type PopoverBodyProps = ComponentPropsWithRef<"div">;

export type PopoverFooterProps = ComponentPropsWithRef<"div">;

export interface PopoverProps extends PopoverRootProps, PopoverContract {
  /** Footer action area. */
  actions?: ReactNode;
  /** Supporting copy in the header. */
  description?: ReactNode;
  /**
   * Whether to render an arrow pointing at the trigger.
   *
   * @defaultValue false
   */
  showArrow?: boolean;
  /**
   * Whether to show a close button at the top end corner.
   *
   * @defaultValue false
   */
  showCloseButton?: boolean;
  /** Popover title. */
  title?: ReactNode;
  /** Trigger content that opens the popover. */
  trigger?: ReactNode;
}
// #endregion

// #region Anatomy
const Root = withProvider(ArkPopover.Root, "root");

const Trigger = withContext(ArkPopover.Trigger, "trigger");

const Anchor = withContext(ArkPopover.Anchor, "anchor");

const Positioner = withContext(ArkPopover.Positioner, "positioner");

const Content = withContext(ArkPopover.Content, {
  slot: "root",
  name: "Content",
});

const ArrowTip = withContext(ArkPopover.ArrowTip, "arrowTip");

const Arrow = withContext(ArkPopover.Arrow, "arrow");

const Header = withContext("div", "header");

const Title = withContext(ArkPopover.Title, "title");

const Description = withContext(ArkPopover.Description, "description");

const Body = withContext("div", "body");

const Footer = withContext("div", "footer");

const CloseTrigger = withContext(ArkPopover.CloseTrigger, "closeTrigger");

/** Corner close button placement used by the shorthand. */
const InlineCloseTrigger = withContext(ArkPopover.CloseTrigger, {
  slot: "close",
  name: "CloseTrigger",
});
// #endregion

// #region Shorthand
export function PopoverShorthand({
  actions,
  children,
  classNames,
  description,
  showArrow = false,
  showCloseButton = false,
  title,
  trigger,
  ...rest
}: PopoverProps) {
  const { m } = useLocale();
  const hasHeader = title !== undefined || description !== undefined;

  return (
    <Root {...rest}>
      {trigger !== undefined && (
        <Trigger
          className={classNames?.trigger}
          render={trigger as ReactElement}
        />
      )}

      <Portal>
        <Positioner className={classNames?.positioner}>
          <Content className={classNames?.root}>
            {showArrow && (
              <Arrow
                className={classNames?.arrow}
                style={
                  {
                    "--arrow-background": "var(--popover)",
                    "--arrow-size": "calc(1.5 * var(--spacing))",
                  } as CSSProperties
                }
              >
                <ArrowTip className={classNames?.arrowTip} />
              </Arrow>
            )}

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
              <ScrollArea>
                <Body className={cn("overflow-visible", classNames?.body)}>
                  {children}
                </Body>
              </ScrollArea>
            )}

            {actions !== undefined && (
              <Footer className={classNames?.footer}>{actions}</Footer>
            )}

            {showCloseButton && (
              <InlineCloseTrigger
                className={classNames?.close}
                render={
                  <Button
                    aria-label={m("popover.close")}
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
  PopoverAnchorProps,
  PopoverArrowProps,
  PopoverArrowTipProps,
  PopoverCloseTriggerProps,
  PopoverContentProps,
  PopoverDescriptionProps,
  PopoverPositionerProps,
  PopoverTitleProps,
  PopoverTriggerProps,
} from "@ark-ui/react/popover";

export const Popover = Object.assign(PopoverShorthand, {
  Anchor,
  Arrow,
  ArrowTip,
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

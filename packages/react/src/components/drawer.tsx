import { Drawer as ArkDrawer } from "@ark-ui/react/drawer";
import { Portal } from "@ark-ui/react/portal";
import type { DrawerRootProps as DrawerRootPrimitiveProps } from "@ark-ui/react/drawer";
import type { DrawerContract, DrawerRootContract } from "@pisagor/contracts";
import { drawerRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef, ReactNode, ReactElement } from "react";
import { createSlotContext } from "../internal";
import { ScrollArea } from "./scroll-area";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Drawer",
  recipe: drawerRecipe,
});
// #endregion

// #region Types
/**
 * `placement` is not a prop: it always follows `swipeDirection` so the slide
 * animation and rounded edge match the dismiss gesture.
 */
export type DrawerRootProps = DrawerRootPrimitiveProps &
  Omit<DrawerRootContract, "placement">;

export type DrawerContentInnerProps = ComponentPropsWithRef<"div">;

export type DrawerHeaderProps = ComponentPropsWithRef<"div">;

export type DrawerBodyProps = ComponentPropsWithRef<"div">;

export type DrawerFooterProps = ComponentPropsWithRef<"div">;

export interface DrawerProps extends DrawerRootProps, DrawerContract {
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
  /** Drawer title. */
  title?: ReactNode;
  /** Trigger content that opens the drawer. */
  trigger?: ReactNode;
}
// #endregion

// #region Anatomy
const SWIPE_DIRECTION_TO_PLACEMENT = {
  down: "bottom",
  end: "right",
  start: "left",
  up: "top",
} as const;

const RootBase = withProvider(ArkDrawer.Root, "root");

function Root({ swipeDirection = "down", ...rest }: DrawerRootProps) {
  return (
    <RootBase
      {...rest}
      placement={SWIPE_DIRECTION_TO_PLACEMENT[swipeDirection]}
      swipeDirection={swipeDirection}
    />
  );
}

const Trigger = withContext(ArkDrawer.Trigger, "trigger");

const Backdrop = withContext(ArkDrawer.Backdrop, "backdrop");

const Positioner = withContext(ArkDrawer.Positioner, "positioner");

const Content = withContext(ArkDrawer.Content, "content");

// Ark semantics: `Grabber` is the padded drag hit area (`grabberWrapper` slot),
// `GrabberIndicator` is the visible bar (`grabber` slot).
const GrabberIndicator = withContext(ArkDrawer.GrabberIndicator, {
  slot: "grabber",
  name: "GrabberIndicator",
});

const Grabber = withContext(ArkDrawer.Grabber, {
  slot: "grabberWrapper",
  name: "Grabber",
});

const ContentInner = withContext("div", "contentInner");

const Header = withContext("div", "header");

const Title = withContext(ArkDrawer.Title, "title");

const Description = withContext(ArkDrawer.Description, "description");

const Body = withContext("div", "body");

const Footer = withContext("div", "footer");

const CloseTrigger = withContext(ArkDrawer.CloseTrigger, "closeTrigger");
// #endregion

// #region Shorthand
export function DrawerShorthand({
  actions,
  children,
  classNames,
  description,
  scrollFade = false,
  title,
  trigger,
  ...rest
}: DrawerProps) {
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
        <Backdrop className={classNames?.backdrop} />

        <Positioner className={classNames?.positioner}>
          <Content className={classNames?.content}>
            <Grabber className={classNames?.grabberWrapper}>
              <GrabberIndicator className={classNames?.grabber} />
            </Grabber>

            <ContentInner className={classNames?.contentInner}>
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
            </ContentInner>

            {actions !== undefined && (
              <Footer className={classNames?.footer}>
                <ContentInner className={classNames?.contentInner}>
                  {actions}
                </ContentInner>
              </Footer>
            )}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

// #region Display Names
Root.displayName = "Drawer.Root";
// #endregion

export type {
  DrawerBackdropProps,
  DrawerCloseTriggerProps,
  DrawerContentProps,
  DrawerDescriptionProps,
  DrawerGrabberIndicatorProps,
  DrawerGrabberProps,
  DrawerPositionerProps,
  DrawerTitleProps,
  DrawerTriggerProps,
} from "@ark-ui/react/drawer";

export const Drawer = Object.assign(DrawerShorthand, {
  Backdrop,
  Body,
  CloseTrigger,
  Content,
  ContentInner,
  Description,
  Footer,
  Grabber,
  GrabberIndicator,
  Header,
  Positioner,
  Root,
  Title,
  Trigger,
});

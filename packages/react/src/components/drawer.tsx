import { Drawer as ArkDrawer } from "@ark-ui/react/drawer";
import { Portal } from "@ark-ui/react/portal";
import { drawerRecipe } from "@pisagor/recipes";
import type {
  ComponentProps,
  ComponentPropsWithRef,
  ReactNode,
  ReactElement,
} from "react";
import { createSlotContext } from "../utils";
import { ScrollArea } from "./scroll-area";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Drawer",
  recipe: drawerRecipe,
});

const SWIPE_DIRECTION_TO_PLACEMENT = {
  down: "bottom",
  end: "right",
  start: "left",
  up: "top",
} as const;

const RootBase = withProvider(ArkDrawer.Root, "root");

/**
 * `placement` is not a prop: it always follows `swipeDirection` so the slide
 * animation and rounded edge match the dismiss gesture.
 */
function Root({
  swipeDirection = "down",
  ...rest
}: Omit<ComponentProps<typeof RootBase>, "placement">) {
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
  slot: "grabberIndicator",
  name: "GrabberIndicator",
});

const Grabber = withContext(ArkDrawer.Grabber, {
  slot: "grabber",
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
export interface DrawerProps extends ComponentProps<typeof Root> {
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
  trigger?: ReactElement;
}

function DrawerShorthand({
  actions,
  children,
  description,
  scrollFade = false,
  title,
  trigger,
  ...rest
}: DrawerProps) {
  const hasHeader = title !== undefined || description !== undefined;

  return (
    <Root {...rest}>
      {trigger !== undefined && <Trigger render={trigger} />}

      <Portal>
        <Backdrop />

        <Positioner>
          <Content>
            <Grabber>
              <GrabberIndicator />
            </Grabber>

            <ContentInner>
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
            </ContentInner>

            {actions !== undefined && (
              <Footer>
                <ContentInner>{actions}</ContentInner>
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

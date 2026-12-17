import { FloatingPanel as ArkFloatingPanel } from "@ark-ui/react/floating-panel";
import { Portal } from "@ark-ui/react/portal";
import type { FloatingPanelRootProps as FloatingPanelRootPrimitiveProps } from "@ark-ui/react/floating-panel";
import {
  ArrowsOutIcon,
  CornersInIcon,
  MinusIcon,
  XIcon,
} from "@phosphor-icons/react";
import type { FloatingPanelRootContract } from "@pisagor/contracts";
import type { FloatingPanelRecipeSlot } from "@pisagor/recipes";
import { floatingPanelRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef, ReactNode, ReactElement } from "react";
import { createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";
import { ScrollArea } from "./scroll-area";

// #region Context
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "FloatingPanel",
  recipe: floatingPanelRecipe,
});
// #endregion

// #region Types
export type FloatingPanelRootProps = FloatingPanelRootPrimitiveProps &
  FloatingPanelRootContract;

export type FloatingPanelFooterProps = ComponentPropsWithRef<"div">;

export interface FloatingPanelProps extends FloatingPanelRootProps {
  /** Footer action area. */
  actions?: ReactNode;
  /** Panel body content. */
  children?: ReactNode;
  /** Per-slot class name overrides. */
  classNames?: Partial<Record<FloatingPanelRecipeSlot, string>>;
  /** Leading header content, such as an icon. */
  icon?: ReactNode;
  /**
   * Whether to render resize handles on every edge and corner.
   *
   * @defaultValue true
   */
  resizable?: boolean;
  /**
   * Whether to add a fade effect to the scrollable body.
   *
   * @defaultValue false
   */
  scrollFade?: boolean;
  /**
   * Whether to show the close button in the header.
   *
   * @defaultValue true
   */
  showCloseButton?: boolean;
  /**
   * Whether to show minimize, maximize and restore buttons in the header.
   *
   * @defaultValue true
   */
  showStageControls?: boolean;
  /** Panel title. */
  title?: ReactNode;
  /** Trigger element that opens the panel. */
  trigger?: ReactNode;
}
// #endregion

// #region Anatomy
const Root = withProvider(ArkFloatingPanel.Root, "root");

const Trigger = withContext(ArkFloatingPanel.Trigger, "trigger");

const Positioner = withContext(ArkFloatingPanel.Positioner, "positioner");

const Content = withContext(ArkFloatingPanel.Content, "content");

const DragTrigger = withContext(ArkFloatingPanel.DragTrigger, "dragTrigger");

const Header = withContext(ArkFloatingPanel.Header, "header");

const Title = withContext(ArkFloatingPanel.Title, "title");

const Control = withContext(ArkFloatingPanel.Control, "control");

const StageTrigger = withContext(ArkFloatingPanel.StageTrigger, "stageTrigger");

const CloseTrigger = withContext(ArkFloatingPanel.CloseTrigger, "closeTrigger");

const ResizeTrigger = withContext(
  ArkFloatingPanel.ResizeTrigger,
  "resizeTrigger",
);

const Body = withContext(ArkFloatingPanel.Body, "body");

const Footer = withContext("div", "footer");
// #endregion

// #region Shorthand
const resizeAxes = ["n", "e", "w", "s", "ne", "se", "sw", "nw"] as const;

function StageControls() {
  const { m } = useLocale();
  const slots = useSlots();

  return (
    <>
      <StageTrigger
        stage="minimized"
        render={
          <Button
            aria-label={m("floatingPanel.minimize")}
            size="icon-xs"
            variant="ghost"
          >
            <MinusIcon />
          </Button>
        }
      />

      <StageTrigger
        stage="maximized"
        render={
          <Button
            aria-label={m("floatingPanel.maximize")}
            size="icon-xs"
            variant="ghost"
          >
            <ArrowsOutIcon />
          </Button>
        }
      />

      <StageTrigger
        stage="default"
        render={
          <Button
            aria-label={m("floatingPanel.restore")}
            size="icon-xs"
            variant="outline"
          >
            <CornersInIcon className={slots.maximizedIcon()} />
            <ArrowsOutIcon className={slots.minimizedIcon()} />
          </Button>
        }
      />
    </>
  );
}

export function FloatingPanelShorthand({
  actions,
  children,
  classNames,
  icon,
  resizable = true,
  scrollFade = false,
  showCloseButton = true,
  showStageControls = true,
  title,
  trigger,
  ...rest
}: FloatingPanelProps) {
  const { m } = useLocale();
  const hasControls = showStageControls || showCloseButton;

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
          <Content className={classNames?.content}>
            <DragTrigger className={classNames?.dragTrigger}>
              <Header className={classNames?.header}>
                {icon}

                {title !== undefined && (
                  <Title className={classNames?.title}>{title}</Title>
                )}

                {hasControls && (
                  <Control className={classNames?.control}>
                    {showStageControls && <StageControls />}

                    {showCloseButton && (
                      <CloseTrigger
                        className={classNames?.closeTrigger}
                        render={
                          <Button
                            aria-label={m("floatingPanel.close")}
                            size="icon-xs"
                          >
                            <XIcon />
                          </Button>
                        }
                      />
                    )}
                  </Control>
                )}
              </Header>
            </DragTrigger>

            {children !== undefined && (
              <ScrollArea scrollFade={scrollFade}>
                <Body className={classNames?.body}>{children}</Body>
              </ScrollArea>
            )}

            {actions !== undefined && (
              <Footer className={classNames?.footer}>{actions}</Footer>
            )}

            {resizable &&
              resizeAxes.map((placement) => (
                <ResizeTrigger
                  placement={placement}
                  className={classNames?.resizeTrigger}
                  key={placement}
                />
              ))}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

export type {
  FloatingPanelBodyProps,
  FloatingPanelCloseTriggerProps,
  FloatingPanelContentProps,
  FloatingPanelControlProps,
  FloatingPanelDragTriggerProps,
  FloatingPanelHeaderProps,
  FloatingPanelPositionerProps,
  FloatingPanelResizeTriggerProps,
  FloatingPanelStageTriggerProps,
  FloatingPanelTitleProps,
  FloatingPanelTriggerProps,
} from "@ark-ui/react/floating-panel";

export const FloatingPanel = Object.assign(FloatingPanelShorthand, {
  Body,
  CloseTrigger,
  Content,
  Control,
  DragTrigger,
  Footer,
  Header,
  Positioner,
  ResizeTrigger,
  Root,
  StageTrigger,
  Title,
  Trigger,
});

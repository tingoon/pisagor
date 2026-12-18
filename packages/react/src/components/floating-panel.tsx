import { FloatingPanel as ArkFloatingPanel } from "@ark-ui/react/floating-panel";
import { Portal } from "@ark-ui/react/portal";
import {
  ArrowsOutIcon,
  CornersInIcon,
  MinusIcon,
  XIcon,
} from "@phosphor-icons/react";
import type { FloatingPanelRecipeSlot } from "@pisagor/recipes";
import { floatingPanelRecipe } from "@pisagor/recipes";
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
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "FloatingPanel",
  recipe: floatingPanelRecipe,
});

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

export interface FloatingPanelProps extends ComponentProps<typeof Root> {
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
  trigger?: ReactElement;
}

function FloatingPanelShorthand({
  actions,
  children,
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
      {trigger !== undefined && <Trigger render={trigger} />}

      <Portal>
        <Positioner>
          <Content>
            <DragTrigger>
              <Header>
                {icon}

                {title !== undefined && <Title>{title}</Title>}

                {hasControls && (
                  <Control>
                    {showStageControls && <StageControls />}

                    {showCloseButton && (
                      <CloseTrigger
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
                <Body>{children}</Body>
              </ScrollArea>
            )}

            {actions !== undefined && <Footer>{actions}</Footer>}

            {resizable &&
              resizeAxes.map((placement) => (
                <ResizeTrigger placement={placement} key={placement} />
              ))}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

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

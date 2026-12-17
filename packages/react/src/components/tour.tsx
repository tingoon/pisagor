import { Portal } from "@ark-ui/react/portal";
import { Tour as ArkTour, useTour } from "@ark-ui/react/tour";
import { ark } from "@ark-ui/react/factory";
import type {
  TourRootProps as TourRootPrimitiveProps,
  TourStepDetails,
  UseTourProps,
} from "@ark-ui/react/tour";
import { CaretLeftIcon, CaretRightIcon, XIcon } from "@phosphor-icons/react";
import type { TourRootContract } from "@pisagor/contracts";
import type { TourRecipeSlot } from "@pisagor/recipes";
import { tourRecipe } from "@pisagor/recipes";
import type {
  ComponentPropsWithRef,
  CSSProperties,
  ReactElement,
  ReactNode,
} from "react";
import { useEffect } from "react";
import { createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Context
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "Tour",
  recipe: tourRecipe,
});
// #endregion

// #region Types
export type TourStepType = TourStepDetails;

export type TourRootProps = TourRootPrimitiveProps & TourRootContract;

export type TourHeaderProps = ComponentPropsWithRef<"div">;

export type TourBodyProps = ComponentPropsWithRef<"div">;

export interface TourProps
  extends
    UseTourProps,
    Omit<TourRootPrimitiveProps, "children" | "tour">,
    TourRootContract {
  /** Page content rendered next to the trigger (usually the step targets). */
  children?: ReactNode;
  /** Per-slot class name overrides. */
  classNames?: Partial<Record<TourRecipeSlot, string>>;
  /**
   * Whether to render an arrow on tooltip steps.
   *
   * @defaultValue false
   */
  showArrow?: boolean;
  /**
   * Whether to show a close button at the top end corner.
   *
   * @defaultValue true
   */
  showCloseButton?: boolean;
  /** Element that starts the tour when clicked. */
  trigger?: ReactNode;
}
// #endregion

// #region Anatomy
const Root = withProvider(ArkTour.Root, "root");

const Backdrop = withContext(ArkTour.Backdrop, "backdrop");

const Spotlight = withContext(ArkTour.Spotlight, "spotlight");

const Positioner = withContext(ArkTour.Positioner, "positioner");

const Content = withContext(ArkTour.Content, "content");

const ArrowTip = withContext(ArkTour.ArrowTip, "arrowTip");

const Arrow = withContext(ArkTour.Arrow, "arrow");

const Header = withContext("div", "header");

const Title = withContext(ArkTour.Title, "title");

const Description = withContext(ArkTour.Description, "description");

const ProgressText = withContext(ArkTour.ProgressText, "progressText");

const Body = withContext("div", "body");

const Control = withContext(ArkTour.Control, "control");

const ActionTrigger = withContext(ArkTour.ActionTrigger, "actionTrigger");

const CloseTrigger = withContext(ArkTour.CloseTrigger, "closeTrigger");

/** Corner close button placement used by the shorthand. */
const InlineCloseTrigger = withContext(ArkTour.CloseTrigger, {
  slot: "close",
  name: "CloseTrigger",
});
// #endregion

// #region Shorthand
function CloseLabel() {
  const { m } = useLocale();
  const slots = useSlots();

  return <span className={slots.closeLabel()}>{m("tour.close")}</span>;
}

export function TourShorthand({
  children,
  classNames,
  immediate,
  lazyMount,
  onExitComplete,
  present,
  recipe,
  showArrow = false,
  showCloseButton = true,
  skipAnimationOnMount,
  trigger,
  unmountOnExit,
  ...tourProps
}: TourProps) {
  const tour = useTour(tourProps);
  const isOpen = tour.open;

  // Spotlight offsets are measured against the body.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    document.body.classList.add("relative");

    return () => {
      document.body.classList.remove("relative");
    };
  }, [isOpen]);

  return (
    <Root
      immediate={immediate}
      lazyMount={lazyMount}
      onExitComplete={onExitComplete}
      present={present}
      recipe={recipe}
      skipAnimationOnMount={skipAnimationOnMount}
      tour={tour}
      unmountOnExit={unmountOnExit}
    >
      {trigger !== undefined && (
        <ark.button
          onClick={() => tour.start()}
          render={trigger as ReactElement}
        />
      )}

      {children}

      <Portal>
        <Backdrop className={classNames?.backdrop} />
        <Spotlight className={classNames?.spotlight} />

        <Positioner className={classNames?.positioner}>
          <Content className={classNames?.content}>
            {showArrow && (
              <Arrow
                className={classNames?.arrow}
                style={
                  {
                    "--arrow-background": "var(--background)",
                    "--arrow-size": "calc(1.5 * var(--spacing))",
                  } as CSSProperties
                }
              >
                <ArrowTip className={classNames?.arrowTip} />
              </Arrow>
            )}

            <Header className={classNames?.header}>
              <ProgressText className={classNames?.progressText} />
              <Title className={classNames?.title} />
              <Description className={classNames?.description} />
            </Header>

            <ArkTour.Actions>
              {(actions) =>
                actions.length > 0 && (
                  <Control className={classNames?.control}>
                    {actions.map((action) => (
                      <ActionTrigger
                        action={action}
                        className={classNames?.actionTrigger}
                        key={action.label}
                        render={
                          <Button
                            size="sm"
                            variant={
                              action.action === "dismiss" ||
                              action.action === "prev"
                                ? "outline"
                                : "default"
                            }
                          >
                            {action.action === "prev" && <CaretLeftIcon />}
                            {action.label}
                            {action.action === "next" && <CaretRightIcon />}
                          </Button>
                        }
                      />
                    ))}
                  </Control>
                )
              }
            </ArkTour.Actions>

            {showCloseButton && (
              <InlineCloseTrigger
                className={classNames?.close}
                render={
                  <Button
                    className={classNames?.closeButton}
                    size="icon-md"
                    variant="ghost"
                  >
                    <XIcon />
                    <CloseLabel />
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

export { useTour, useTourContext } from "@ark-ui/react/tour";

export type {
  TourActionTriggerProps,
  TourArrowProps,
  TourArrowTipProps,
  TourBackdropProps,
  TourCloseTriggerProps,
  TourContentProps,
  TourControlProps,
  TourDescriptionProps,
  TourPositionerProps,
  TourProgressTextProps,
  TourSpotlightProps,
  TourTitleProps,
  UseTourProps,
  UseTourReturn,
} from "@ark-ui/react/tour";

export const Tour = Object.assign(TourShorthand, {
  ActionTrigger,
  Actions: ArkTour.Actions,
  Arrow,
  ArrowTip,
  Backdrop,
  Body,
  CloseTrigger,
  Content,
  Control,
  Description,
  Header,
  Positioner,
  ProgressText,
  Root,
  Spotlight,
  Title,
});

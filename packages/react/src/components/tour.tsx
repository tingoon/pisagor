import { Portal } from "@ark-ui/react/portal";
import { Tour as ArkTour, useTour } from "@ark-ui/react/tour";
import { ark } from "@ark-ui/react/factory";
import type { UseTourProps } from "@ark-ui/react/tour";
import { CaretLeftIcon, CaretRightIcon, XIcon } from "@phosphor-icons/react";
import type { TourRecipeSlot } from "@pisagor/recipes";
import { tourRecipe } from "@pisagor/recipes";
import type {
  ComponentProps,
  CSSProperties,
  ReactElement,
  ReactNode,
} from "react";
import { useEffect } from "react";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Anatomy
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "Tour",
  recipe: tourRecipe,
});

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
  slot: "inlineCloseTrigger",
  name: "InlineCloseTrigger",
});
// #endregion

export type StepType = ArkTour.StepDetails;
export type TourStepType = StepType;

// #region Shorthand
function CloseLabel() {
  const { m } = useLocale();
  const slots = useSlots();

  return <span className={slots.closeLabel()}>{m("tour.close")}</span>;
}

export interface TourProps
  extends
    UseTourProps,
    Omit<
      ComponentProps<typeof Root>,
      "children" | "className" | "classNames" | "tour"
    > {
  /** Page content rendered next to the trigger (usually the step targets). */
  children?: ReactNode;
  /** Root class name. */
  className?: string;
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
  trigger?: ReactElement;
}

function TourShorthand({
  children,
  className,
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
      {...({
        className,
        classNames,
        immediate,
        lazyMount,
        onExitComplete,
        present,
        recipe,
        skipAnimationOnMount,
        tour,
        unmountOnExit,
      } as ComponentProps<typeof Root>)}
    >
      {trigger !== undefined && (
        <ark.button onClick={() => tour.start()} render={trigger} />
      )}

      {children}

      <Portal>
        <Backdrop />
        <Spotlight />

        <Positioner>
          <Content>
            {showArrow && (
              <Arrow
                style={
                  {
                    "--arrow-background": "var(--background)",
                    "--arrow-size": "calc(1.5 * var(--spacing))",
                  } as CSSProperties
                }
              >
                <ArrowTip />
              </Arrow>
            )}

            <Header>
              <ProgressText />
              <Title />
              <Description />
            </Header>

            <ArkTour.Actions>
              {(actions) =>
                actions.length > 0 && (
                  <Control>
                    {actions.map((action) => (
                      <ActionTrigger
                        action={action}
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
                render={
                  <Button size="icon-md" variant="ghost">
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

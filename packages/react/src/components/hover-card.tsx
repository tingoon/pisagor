import { HoverCard as ArkHoverCard } from "@ark-ui/react/hover-card";
import { Portal } from "@ark-ui/react/portal";
import { hoverCardRecipe } from "@pisagor/recipes";
import type {
  ComponentProps,
  CSSProperties,
  ReactElement,
  ReactNode,
} from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "HoverCard",
  recipe: hoverCardRecipe,
});

const Root = withProvider(ArkHoverCard.Root, "root");

const Trigger = withContext(ArkHoverCard.Trigger, "trigger");

const Positioner = withContext(ArkHoverCard.Positioner, "positioner");

const Content = withContext(ArkHoverCard.Content, "content");

const ArrowTip = withContext(ArkHoverCard.ArrowTip, "arrowTip");

const Arrow = withContext(ArkHoverCard.Arrow, "arrow");
// #endregion

// #region Shorthand
export interface HoverCardProps extends ComponentProps<typeof Root> {
  /** Card content. */
  children?: ReactNode;
  /**
   * Whether to render the arrow pointing at the trigger.
   *
   * @defaultValue true
   */
  showArrow?: boolean;
  /** Trigger element that opens the card on hover or focus. */
  trigger?: ReactElement;
}

function HoverCardShorthand({
  children,
  showArrow = true,
  trigger,
  ...rest
}: HoverCardProps) {
  return (
    <Root {...rest}>
      {trigger !== undefined && <Trigger render={trigger} />}

      <Portal>
        <Positioner>
          <Content>
            {children}

            {showArrow && (
              <Arrow
                style={
                  {
                    "--arrow-background": "var(--popover)",
                    "--arrow-size": "calc(1.5 * var(--spacing))",
                  } as CSSProperties
                }
              >
                <ArrowTip />
              </Arrow>
            )}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

export const HoverCard = Object.assign(HoverCardShorthand, {
  Arrow,
  ArrowTip,
  Content,
  Positioner,
  Root,
  Trigger,
});

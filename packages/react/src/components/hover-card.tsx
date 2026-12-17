import { HoverCard as ArkHoverCard } from "@ark-ui/react/hover-card";
import { Portal } from "@ark-ui/react/portal";
import type { HoverCardRootProps as HoverCardRootPrimitiveProps } from "@ark-ui/react/hover-card";
import type {
  HoverCardContract,
  HoverCardRootContract,
} from "@pisagor/contracts";
import { hoverCardRecipe } from "@pisagor/recipes";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "HoverCard",
  recipe: hoverCardRecipe,
});
// #endregion

// #region Types
export type HoverCardRootProps = HoverCardRootPrimitiveProps &
  HoverCardRootContract;

export interface HoverCardProps extends HoverCardRootProps, HoverCardContract {
  /** Card content. */
  children?: ReactNode;
  /**
   * Whether to render the arrow pointing at the trigger.
   *
   * @defaultValue true
   */
  showArrow?: boolean;
  /** Trigger element that opens the card on hover or focus. */
  trigger?: ReactNode;
}
// #endregion

// #region Anatomy
const Root = withProvider(ArkHoverCard.Root, {
  slot: "root",
  defaultProps: {
    closeDelay: 300,
    openDelay: 600,
    positioning: { placement: "top" },
  },
});

const Trigger = withContext(ArkHoverCard.Trigger, "trigger");

const Positioner = withContext(ArkHoverCard.Positioner, "positioner");

const Content = withContext(ArkHoverCard.Content, "content");

const ArrowTip = withContext(ArkHoverCard.ArrowTip, "arrowTip");

const Arrow = withContext(ArkHoverCard.Arrow, "arrow");
// #endregion

// #region Shorthand
export function HoverCardShorthand({
  children,
  classNames,
  showArrow = true,
  trigger,
  ...rest
}: HoverCardProps) {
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
            {children}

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
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

export type {
  HoverCardArrowProps,
  HoverCardArrowTipProps,
  HoverCardContentProps,
  HoverCardPositionerProps,
  HoverCardTriggerProps,
} from "@ark-ui/react/hover-card";

export const HoverCard = Object.assign(HoverCardShorthand, {
  Arrow,
  ArrowTip,
  Content,
  Positioner,
  Root,
  Trigger,
});

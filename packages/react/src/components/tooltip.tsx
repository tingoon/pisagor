import { Portal } from "@ark-ui/react/portal";
import { Tooltip as ArkTooltip } from "@ark-ui/react/tooltip";
import type { TooltipContract } from "@pisagor/contracts";
import { tooltipRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Tooltip",
  recipe: tooltipRecipe,
});

const Root = withProvider(ArkTooltip.Root, "root");

const Trigger = withContext(ArkTooltip.Trigger, "trigger");

const Positioner = withContext(ArkTooltip.Positioner, "positioner");

const Content = withContext(ArkTooltip.Content, "content");

const Arrow = withContext(ArkTooltip.Arrow, "arrow");

const ArrowTip = withContext(ArkTooltip.ArrowTip, "arrowTip");
// #endregion

type ContextApi = Parameters<ArkTooltip.ContextProps["children"]>[0];

export type TooltipTriggerHandleProps = ReturnType<
  ContextApi["getTriggerProps"]
>;

export type TriggerHandle = (props: TooltipTriggerHandleProps) => ReactElement;

// #region Shorthand
export interface TooltipProps
  extends Omit<ComponentProps<typeof Root>, "children">, TooltipContract {
  /**
   * Trigger element or render function that receives trigger props from the
   * handle API
   */
  children: ReactElement | TriggerHandle;
  content: ReactNode;
  /** Class merged onto the tooltip content element */
  className?: string;
  /**
   * Whether to render the arrow pointing at the trigger.
   *
   * @defaultValue true
   */
  showArrow?: boolean;
  /** Extra props forwarded to the tooltip arrow element */
  arrowProps?: Omit<ArkTooltip.ArrowProps, "children" | "className">;
  /** Extra props forwarded to the tooltip content element */
  contentProps?: Omit<ArkTooltip.ContentProps, "children" | "className">;
  /** Extra props forwarded to the tooltip positioner element */
  positionerProps?: Omit<ArkTooltip.PositionerProps, "children" | "className">;
  /** Extra props forwarded to the tooltip trigger element */
  triggerProps?: Omit<
    ArkTooltip.TriggerProps,
    "asChild" | "children" | "className" | "render"
  >;
}

function TooltipShorthand({
  arrowProps,
  showArrow = true,
  children,
  content,
  contentProps,
  positionerProps,
  triggerProps,
  className,
  ...rest
}: TooltipProps) {
  const trigger =
    typeof children === "function" ? (
      <ArkTooltip.Context>
        {(api) => children(api.getTriggerProps())}
      </ArkTooltip.Context>
    ) : (
      <Trigger {...triggerProps} render={children} />
    );

  return (
    <Root {...rest}>
      {trigger}

      <Portal>
        <Positioner {...positionerProps}>
          <Content {...contentProps} className={className}>
            {showArrow && (
              <Arrow {...arrowProps}>
                <ArrowTip />
              </Arrow>
            )}

            {content}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

export const Tooltip = Object.assign(TooltipShorthand, {
  Arrow,
  ArrowTip,
  Content,
  Positioner,
  Root,
  Trigger,
});

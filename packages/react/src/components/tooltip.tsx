import { Portal } from "@ark-ui/react/portal";
import { Tooltip as ArkTooltip } from "@ark-ui/react/tooltip";
import type {
  TooltipArrowProps,
  TooltipContentProps,
  TooltipContextProps,
  TooltipPositionerProps,
  TooltipRootProps as TooltipRootPrimitiveProps,
  TooltipTriggerProps,
} from "@ark-ui/react/tooltip";
import type { TooltipContract, TooltipRootContract } from "@pisagor/contracts";
import { tooltipRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { ReactElement, ReactNode } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Tooltip",
  recipe: tooltipRecipe,
});
// #endregion

// #region Types
export type TooltipRootProps = TooltipRootPrimitiveProps & TooltipRootContract;

type TooltipContextApi = Parameters<TooltipContextProps["children"]>[0];

export type TooltipTriggerHandleProps = ReturnType<
  TooltipContextApi["getTriggerProps"]
>;

export type TooltipTriggerHandle = (
  props: TooltipTriggerHandleProps,
) => ReactElement;

export interface TooltipProps
  extends Omit<TooltipRootProps, "children">, TooltipContract {
  /**
   * Trigger element or render function that receives trigger props from the
   * handle API
   */
  children: ReactElement | TooltipTriggerHandle;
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
  arrowProps?: Omit<TooltipArrowProps, "children" | "className">;
  /** Extra props forwarded to the tooltip content element */
  contentProps?: Omit<TooltipContentProps, "children" | "className">;
  /** Extra props forwarded to the tooltip positioner element */
  positionerProps?: Omit<TooltipPositionerProps, "children" | "className">;
  /** Extra props forwarded to the tooltip trigger element */
  triggerProps?: Omit<
    TooltipTriggerProps,
    "asChild" | "children" | "className" | "render"
  >;
}
// #endregion

// #region Anatomy
const TooltipRoot = withProvider(ArkTooltip.Root, {
  slot: "root",
  defaultProps: {
    closeDelay: 150,
    openDelay: 400,
    positioning: { placement: "top" },
  },
});

const TooltipTrigger = withContext(ArkTooltip.Trigger, "trigger");

const TooltipPositioner = withContext(ArkTooltip.Positioner, "positioner");

const TooltipContent = withContext(ArkTooltip.Content, "content");

const TooltipArrow = withContext(ArkTooltip.Arrow, "arrow");

const TooltipArrowTip = withContext(ArkTooltip.ArrowTip, "arrowTip");
// #endregion

// #region Shorthand
function TooltipShorthand({
  arrowProps,
  showArrow = true,
  children,
  content,
  contentProps,
  positionerProps,
  triggerProps,
  className,
  classNames,
  ...rest
}: TooltipProps) {
  const trigger =
    typeof children === "function" ? (
      <ArkTooltip.Context>
        {(api) => children(api.getTriggerProps())}
      </ArkTooltip.Context>
    ) : (
      <TooltipTrigger {...triggerProps} render={children as ReactElement} />
    );

  return (
    <TooltipRoot {...rest}>
      {trigger}

      <Portal>
        <TooltipPositioner {...positionerProps}>
          <TooltipContent
            {...contentProps}
            className={cn(className, classNames?.content)}
          >
            {showArrow && (
              <TooltipArrow {...arrowProps} className={classNames?.arrow}>
                <TooltipArrowTip className={classNames?.arrowTip} />
              </TooltipArrow>
            )}

            {content}
          </TooltipContent>
        </TooltipPositioner>
      </Portal>
    </TooltipRoot>
  );
}
// #endregion

export type {
  TooltipArrowProps,
  TooltipArrowTipProps,
  TooltipContentProps,
  TooltipPositionerProps,
  TooltipTriggerProps,
} from "@ark-ui/react/tooltip";

export const Tooltip = Object.assign(TooltipShorthand, {
  Arrow: TooltipArrow,
  ArrowTip: TooltipArrowTip,
  Content: TooltipContent,
  Positioner: TooltipPositioner,
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
});

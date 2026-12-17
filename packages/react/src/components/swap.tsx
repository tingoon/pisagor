import { Swap as ArkSwap } from "@ark-ui/react/swap";
import type { SwapIndicatorProps, SwapRootProps } from "@ark-ui/react/swap";
import type { SwapRootContract, SwapContract } from "@pisagor/contracts";
import { swapRecipe } from "@pisagor/recipes";
import type { ReactNode } from "react";

// #region Types
export type SwapOnIndicatorProps = SwapIndicatorProps;

export type SwapOffIndicatorProps = SwapIndicatorProps;

export interface SwapProps
  extends SwapRootProps, SwapRootContract, SwapContract {
  off?: ReactNode;
  on?: ReactNode;
  /** Extra props forwarded to the off indicator element */
  offIndicatorProps?: Omit<
    SwapOffIndicatorProps,
    "children" | "type" | "className"
  >;
  /** Extra props forwarded to the on indicator element */
  onIndicatorProps?: Omit<
    SwapOnIndicatorProps,
    "children" | "type" | "className"
  >;
}
// #endregion

// #region Component
export function Swap({
  variant = "fade",
  children,
  off,
  offIndicatorProps,
  on,
  onIndicatorProps,
  recipe = swapRecipe,
  className,
  ...rest
}: SwapProps) {
  return (
    <ArkSwap.Root {...rest} className={recipe({ className, variant })}>
      {on !== undefined && (
        <ArkSwap.Indicator {...onIndicatorProps} type="on">
          {on}
        </ArkSwap.Indicator>
      )}

      {off !== undefined && (
        <ArkSwap.Indicator {...offIndicatorProps} type="off">
          {off}
        </ArkSwap.Indicator>
      )}

      {children}
    </ArkSwap.Root>
  );
}
// #endregion

export type { SwapIndicatorProps } from "@ark-ui/react/swap";

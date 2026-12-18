import {
  Swap as SwapPrimitive,
  type SwapIndicatorProps,
  type SwapRootProps,
} from "@ark-ui/solid";
import type { SwapRootContract, SwapContract } from "@pisagor/contracts";
import { swapRecipe } from "@pisagor/recipes";
import type { JSX } from "solid-js";
import { Show, splitProps } from "solid-js";

export type SwapOnIndicatorProps = SwapIndicatorProps & {
  recipe?: typeof swapRecipe;
};
export type SwapOffIndicatorProps = SwapIndicatorProps;

export interface SwapProps
  extends SwapRootProps, SwapRootContract, SwapContract {
  off?: JSX.Element;
  on?: JSX.Element;
  offIndicatorProps?: Omit<
    SwapOffIndicatorProps,
    "children" | "type" | "class"
  >;
  onIndicatorProps?: Omit<SwapOnIndicatorProps, "children" | "type" | "class">;
}

export function Swap(props: SwapProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "variant",
    "children",
    "off",
    "offIndicatorProps",
    "on",
    "onIndicatorProps",
    "recipe",
    "class",
  ]);

  return (
    <SwapPrimitive.Root
      {...rest}
      class={(local.recipe ?? swapRecipe)({
        class: local.class,
        variant: local.variant ?? "fade",
      })}
    >
      <Show when={local.on !== undefined}>
        <SwapPrimitive.Indicator {...local.onIndicatorProps} type="on">
          {local.on}
        </SwapPrimitive.Indicator>
      </Show>
      <Show when={local.off !== undefined}>
        <SwapPrimitive.Indicator {...local.offIndicatorProps} type="off">
          {local.off}
        </SwapPrimitive.Indicator>
      </Show>
      {local.children}
    </SwapPrimitive.Root>
  );
}

export type { SwapIndicatorProps } from "@ark-ui/solid";

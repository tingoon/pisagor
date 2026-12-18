import { Marquee as MarqueePrimitive } from "@ark-ui/solid";
import type {
  MarqueeContentProps,
  MarqueeEdgeProps,
  MarqueeItemProps,
  MarqueeRootProps as MarqueeRootPrimitiveProps,
  MarqueeViewportProps,
} from "@ark-ui/solid";
import type { MarqueeContract, MarqueeRootContract } from "@pisagor/contracts";
import { marqueeRecipe } from "@pisagor/recipes";
import type { Component, JSX, ComponentProps } from "solid-js";
import { For, Show, splitProps } from "solid-js";
import { createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Marquee",
  recipe: marqueeRecipe,
});
// #endregion

// #region Types
export interface MarqueeRootProps
  extends
    Omit<MarqueeRootPrimitiveProps, "side">,
    Omit<MarqueeRootContract, "items"> {
  /** @defaultValue "horizontal" */
  orientation?: "horizontal" | "vertical";
}
const RootBase: Component<
  MarqueeRootPrimitiveProps & Omit<MarqueeRootContract, "items">
> = withProvider<ComponentProps<typeof MarqueePrimitive.Root>>(
  MarqueePrimitive.Root,
  { name: "Root" },
);

/** Root; maps `orientation` to the Ark `side` and sets spacing / speed defaults. */
function Root(props: MarqueeRootProps): JSX.Element {
  const [local, rest] = splitProps(props, ["orientation"]);
  const horizontal = () => (local.orientation ?? "horizontal") === "horizontal";

  return (
    <RootBase
      spacing="calc(var(--spacing) * 4)"
      speed={50}
      {...rest}
      data-orientation={horizontal() ? "horizontal" : "vertical"}
      side={horizontal() ? "start" : "bottom"}
    />
  );
}

const Viewport = withContext<MarqueeViewportProps>(MarqueePrimitive.Viewport, {
  name: "Viewport",
});

const Content = withContext<MarqueeContentProps>(MarqueePrimitive.Content, {
  name: "Content",
});

const Item = withContext<MarqueeItemProps>(MarqueePrimitive.Item, {
  name: "Item",
});

const Edge = withContext<MarqueeEdgeProps>(MarqueePrimitive.Edge, {
  name: "Edge",
});
// #endregion

// #region Shorthand
export interface MarqueeProps
  extends
    Omit<MarqueeRootProps, "children" | "recipe">,
    MarqueeRootContract,
    MarqueeContract {
  items?: JSX.Element[];
  /**
   * Whether to show the fading edges.
   *
   * @defaultValue true
   */
  showEdges?: boolean;
}

function MarqueeShorthand(props: MarqueeProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "classNames",
    "items",
    "orientation",
    "showEdges",
  ]);
  const horizontal = () => (local.orientation ?? "horizontal") === "horizontal";

  return (
    <Root {...rest} orientation={local.orientation ?? "horizontal"}>
      <Viewport class={local.classNames?.viewport}>
        <Content class={local.classNames?.content}>
          <For each={local.items}>
            {(item) => <Item class={local.classNames?.item}>{item}</Item>}
          </For>
        </Content>
      </Viewport>
      <Show when={local.showEdges ?? true}>
        <Edge
          class={local.classNames?.edge}
          side={horizontal() ? "start" : "top"}
        />
        <Edge
          class={local.classNames?.edge}
          side={horizontal() ? "end" : "bottom"}
        />
      </Show>
    </Root>
  );
}
// #endregion

export type {
  MarqueeContentProps,
  MarqueeEdgeProps,
  MarqueeItemProps,
  MarqueeViewportProps,
} from "@ark-ui/solid";

export const Marquee = Object.assign(MarqueeShorthand, {
  Content,
  Edge,
  Item,
  Root,
  Viewport,
});

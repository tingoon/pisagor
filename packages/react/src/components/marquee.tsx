import { Marquee as ArkMarquee } from "@ark-ui/react/marquee";
import type { MarqueeContract } from "@pisagor/contracts";
import { marqueeRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { Children, isValidElement } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Marquee",
  recipe: marqueeRecipe,
});

const RootBase = withProvider(ArkMarquee.Root, "root");

/** Root; maps `orientation` to the Ark `side` and sets spacing / speed defaults. */
function Root({
  orientation = "horizontal",
  children,
  spacing = "calc(var(--spacing) * 4)",
  speed = 50,
  ...rest
}: Omit<ComponentProps<typeof RootBase>, "side"> & {
  /** @defaultValue "horizontal" */
  orientation?: "horizontal" | "vertical";
}) {
  const side = orientation === "horizontal" ? "start" : "bottom";

  return (
    <RootBase
      {...rest}
      data-orientation={orientation}
      side={side}
      spacing={spacing}
      speed={speed}
    >
      {children}
    </RootBase>
  );
}

const Viewport = withContext(ArkMarquee.Viewport, "viewport");

const Content = withContext(ArkMarquee.Content, "content");

const Item = withContext(ArkMarquee.Item, "item");

const Edge = withContext(ArkMarquee.Edge, "edge");
// #endregion

// #region Shorthand
export interface MarqueeProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "classNames">,
    MarqueeContract {
  items?: ReactNode[];
  /**
   * Whether to show the fading edges.
   *
   * @defaultValue true
   */
  showEdges?: boolean;
}

function MarqueeShorthand({
  items,
  orientation = "horizontal",
  showEdges = true,
  ...rest
}: MarqueeProps) {
  const horizontal = orientation === "horizontal";

  return (
    <Root {...rest} orientation={orientation}>
      <Viewport>
        <Content>
          {Children.toArray(items).map((item) =>
            isValidElement(item) ? (
              <Item key={item.key}>{item}</Item>
            ) : (
              <Item key={String(item)}>{item}</Item>
            ),
          )}
        </Content>
      </Viewport>
      {showEdges ? (
        <>
          <Edge side={horizontal ? "start" : "top"} />
          <Edge side={horizontal ? "end" : "bottom"} />
        </>
      ) : null}
    </Root>
  );
}
// #endregion

// #region Display Names
Root.displayName = "Marquee.Root";
MarqueeShorthand.displayName = "Marquee";
// #endregion

export const Marquee = Object.assign(MarqueeShorthand, {
  Content,
  Edge,
  Item,
  Root,
  Viewport,
});

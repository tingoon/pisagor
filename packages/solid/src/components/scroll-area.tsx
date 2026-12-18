import { ScrollArea as ScrollAreaPrimitive } from "@ark-ui/solid";
import type {
  ScrollAreaContentProps,
  ScrollAreaCornerProps,
  ScrollAreaRootProps as ScrollAreaRootPrimitiveProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
} from "@ark-ui/solid";
import type {
  ScrollAreaRootContract,
  ScrollAreaContract,
} from "@pisagor/contracts";
import {
  type ScrollAreaVariantProps,
  scrollAreaRecipe,
} from "@pisagor/recipes";
import type { Component, JSX, ComponentProps } from "solid-js";
import { splitProps } from "solid-js";
import { createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "ScrollArea",
  recipe: scrollAreaRecipe,
});
// #endregion

// #region Types
type ScrollAreaRootProps = ScrollAreaRootPrimitiveProps &
  ScrollAreaVariantProps &
  ScrollAreaRootContract;
const Root: Component<ScrollAreaRootProps> = withProvider<
  ComponentProps<typeof ScrollAreaPrimitive.Root> & ScrollAreaRootContract
>(ScrollAreaPrimitive.Root, { name: "Root" });

const Viewport = withContext<ScrollAreaViewportProps>(
  ScrollAreaPrimitive.Viewport,
  { name: "Viewport" },
);

const Content = withContext<ScrollAreaContentProps>(
  ScrollAreaPrimitive.Content,
  { name: "Content" },
);

const Corner = withContext<ScrollAreaCornerProps>(ScrollAreaPrimitive.Corner, {
  name: "Corner",
});

const Scrollbar: Component<ScrollAreaScrollbarProps> = withContext<
  ComponentProps<typeof ScrollAreaPrimitive.Scrollbar>
>(ScrollAreaPrimitive.Scrollbar, { name: "Scrollbar" });

const Thumb: Component<ScrollAreaThumbProps> = withContext<
  ComponentProps<typeof ScrollAreaPrimitive.Thumb>
>(ScrollAreaPrimitive.Thumb, { name: "Thumb" });
// #endregion

// #region Shorthand
export interface ScrollAreaProps
  extends Omit<ScrollAreaRootProps, "children">, ScrollAreaContract {
  children?: JSX.Element;
  scrollbarProps?: Omit<
    ScrollAreaScrollbarProps,
    "children" | "class" | "orientation"
  >;
  thumbProps?: Omit<ScrollAreaThumbProps, "children" | "class">;
  viewportProps?: Omit<ScrollAreaViewportProps, "children" | "class">;
}

function ScrollAreaShorthand(props: ScrollAreaProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "scrollFade",
    "children",
    "scrollbarProps",
    "thumbProps",
    "viewportProps",
    "class",
    "classNames",
  ]);

  return (
    <Root {...rest} class={local.class} scrollFade={local.scrollFade}>
      <Viewport {...local.viewportProps} class={local.classNames?.viewport}>
        <Content class={local.classNames?.content}>{local.children}</Content>
      </Viewport>
      <Scrollbar
        {...local.scrollbarProps}
        class={local.classNames?.scrollbar}
        orientation="vertical"
      >
        <Thumb {...local.thumbProps} class={local.classNames?.thumb} />
      </Scrollbar>
      <Scrollbar
        {...local.scrollbarProps}
        class={local.classNames?.scrollbar}
        orientation="horizontal"
      >
        <Thumb {...local.thumbProps} class={local.classNames?.thumb} />
      </Scrollbar>
      <Corner class={local.classNames?.corner} />
    </Root>
  );
}
// #endregion

export type {
  ScrollAreaContentProps,
  ScrollAreaCornerProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
} from "@ark-ui/solid";

export const ScrollArea = Object.assign(ScrollAreaShorthand, {
  Content,
  Corner,
  Root,
  Scrollbar,
  Thumb,
  Viewport,
});

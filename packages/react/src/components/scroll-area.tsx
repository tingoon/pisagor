import { ScrollArea as ArkScrollArea } from "@ark-ui/react/scroll-area";
import { scrollAreaRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "ScrollArea",
  recipe: scrollAreaRecipe,
});

const Root = withProvider(ArkScrollArea.Root, "root");

const Viewport = withContext(ArkScrollArea.Viewport, "viewport");

const Content = withContext(ArkScrollArea.Content, "content");

const Corner = withContext(ArkScrollArea.Corner, "corner");

const Scrollbar = withContext(ArkScrollArea.Scrollbar, "scrollbar");

const Thumb = withContext(ArkScrollArea.Thumb, "thumb");
// #endregion

// #region Closed
export interface ScrollAreaProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  children?: React.ReactNode;
  /** Extra props forwarded to each scroll area scrollbar element */
  scrollbarProps?: Omit<
    ArkScrollArea.ScrollbarProps,
    "children" | "className" | "orientation"
  >;
  /** Extra props forwarded to each scroll area thumb element */
  thumbProps?: Omit<ArkScrollArea.ThumbProps, "children" | "className">;
  /** Extra props forwarded to the scroll area viewport element */
  viewportProps?: Omit<ArkScrollArea.ViewportProps, "children" | "className">;
}

function ScrollAreaShorthand({
  scrollFade,
  children,
  scrollbarProps,
  thumbProps,
  viewportProps,
  className,
  ...rest
}: ScrollAreaProps) {
  return (
    <Root {...rest} className={className} scrollFade={scrollFade}>
      <Viewport {...viewportProps}>
        <Content>{children}</Content>
      </Viewport>

      <Scrollbar {...scrollbarProps} orientation="vertical">
        <Thumb {...thumbProps} />
      </Scrollbar>

      <Scrollbar {...scrollbarProps} orientation="horizontal">
        <Thumb {...thumbProps} />
      </Scrollbar>

      <Corner />
    </Root>
  );
}
// #endregion

// #region Display Names
ScrollAreaShorthand.displayName = "ScrollArea";
// #endregion

export const ScrollArea = Object.assign(ScrollAreaShorthand, {
  Content,
  Corner,
  Root,
  Scrollbar,
  Thumb,
  Viewport,
});

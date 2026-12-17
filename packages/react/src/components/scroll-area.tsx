import { ScrollArea as ArkScrollArea } from "@ark-ui/react/scroll-area";
import type {
  ScrollAreaRootProps as ScrollAreaRootPrimitiveProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
} from "@ark-ui/react/scroll-area";
import type {
  ScrollAreaContract,
  ScrollAreaRootContract,
} from "@pisagor/contracts";
import { scrollAreaRecipe } from "@pisagor/recipes";
import type { ComponentProps, FunctionComponent } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "ScrollArea",
  recipe: scrollAreaRecipe,
});
// #endregion

// #region Anatomy
const ScrollAreaRoot = withProvider(
  ArkScrollArea.Root,
  "root",
) as FunctionComponent<ScrollAreaRootPrimitiveProps & ScrollAreaRootContract>;

const ScrollAreaViewport = withContext(ArkScrollArea.Viewport, "viewport");

const ScrollAreaContent = withContext(ArkScrollArea.Content, "content");

const ScrollAreaCorner = withContext(ArkScrollArea.Corner, "corner");

const ScrollAreaScrollbar = withContext(ArkScrollArea.Scrollbar, "scrollbar");

const ScrollAreaThumb = withContext(ArkScrollArea.Thumb, "thumb");
// #endregion

// #region Types
export interface ScrollAreaProps
  extends
    Omit<ComponentProps<typeof ScrollAreaRoot>, "children">,
    ScrollAreaContract {
  children?: React.ReactNode;
  /** Extra props forwarded to each scroll area scrollbar element */
  scrollbarProps?: Omit<
    ScrollAreaScrollbarProps,
    "children" | "className" | "orientation"
  >;
  /** Extra props forwarded to each scroll area thumb element */
  thumbProps?: Omit<ScrollAreaThumbProps, "children" | "className">;
  /** Extra props forwarded to the scroll area viewport element */
  viewportProps?: Omit<ScrollAreaViewportProps, "children" | "className">;
}
// #endregion

// #region Closed
function ScrollAreaShorthand({
  scrollFade,
  children,
  scrollbarProps,
  thumbProps,
  viewportProps,
  className,
  classNames,
  ...rest
}: ScrollAreaProps) {
  return (
    <ScrollAreaRoot {...rest} className={className} scrollFade={scrollFade}>
      <ScrollAreaViewport {...viewportProps} className={classNames?.viewport}>
        <ScrollAreaContent className={classNames?.content}>
          {children}
        </ScrollAreaContent>
      </ScrollAreaViewport>

      <ScrollAreaScrollbar
        {...scrollbarProps}
        className={classNames?.scrollbar}
        orientation="vertical"
      >
        <ScrollAreaThumb {...thumbProps} className={classNames?.thumb} />
      </ScrollAreaScrollbar>

      <ScrollAreaScrollbar
        {...scrollbarProps}
        className={classNames?.scrollbar}
        orientation="horizontal"
      >
        <ScrollAreaThumb {...thumbProps} className={classNames?.thumb} />
      </ScrollAreaScrollbar>

      <ScrollAreaCorner className={classNames?.corner} />
    </ScrollAreaRoot>
  );
}
// #endregion

// #region Display Names
ScrollAreaShorthand.displayName = "ScrollArea";

// #endregion

export type {
  ScrollAreaContentProps,
  ScrollAreaCornerProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
} from "@ark-ui/react/scroll-area";

export const ScrollArea = Object.assign(ScrollAreaShorthand, {
  Content: ScrollAreaContent,
  Corner: ScrollAreaCorner,
  Root: ScrollAreaRoot,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
  Viewport: ScrollAreaViewport,
});

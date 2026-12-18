import ScrollAreaShorthand from "./scroll-area.svelte";
import Content from "./scroll-area-content.svelte";
import Corner from "./scroll-area-corner.svelte";
import Root from "./scroll-area-root.svelte";
import Scrollbar from "./scroll-area-scrollbar.svelte";
import Thumb from "./scroll-area-thumb.svelte";
import Viewport from "./scroll-area-viewport.svelte";

export type {
  ScrollAreaContentProps,
  ScrollAreaCornerProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
} from "@ark-ui/svelte";

export const ScrollArea = Object.assign(ScrollAreaShorthand, {
  Content,
  Corner,
  Root,
  Scrollbar,
  Thumb,
  Viewport,
});

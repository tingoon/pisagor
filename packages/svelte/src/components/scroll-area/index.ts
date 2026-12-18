import Area from "./scroll-area.svelte";
import AreaContent from "./scroll-area-content.svelte";
import AreaCorner from "./scroll-area-corner.svelte";
import AreaRoot from "./scroll-area-root.svelte";
import AreaScrollbar from "./scroll-area-scrollbar.svelte";
import AreaThumb from "./scroll-area-thumb.svelte";
import AreaViewport from "./scroll-area-viewport.svelte";
export type {
  ScrollAreaContentProps,
  ScrollAreaCornerProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
} from "@ark-ui/svelte";

export const ScrollArea = Object.assign(ScrollAreaShorthand, {
  Content: AreaContent,
  Corner: AreaCorner,
  Root: AreaRoot,
  Scrollbar: AreaScrollbar,
  Thumb: AreaThumb,
  Viewport: AreaViewport,
});

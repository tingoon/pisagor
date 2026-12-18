import Content from "./marquee-content.svelte";
import Edge from "./marquee-edge.svelte";
import Item from "./marquee-item.svelte";
import Root from "./marquee-root.svelte";
import MarqueeShorthand from "./marquee-shorthand.svelte";
import Viewport from "./marquee-viewport.svelte";

export type {
  MarqueeContentProps,
  MarqueeEdgeProps,
  MarqueeItemProps,
  MarqueeViewportProps,
} from "@ark-ui/svelte";

export const Marquee = Object.assign(MarqueeShorthand, {
  Content,
  Edge,
  Item,
  Root,
  Viewport,
});

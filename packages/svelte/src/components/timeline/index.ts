import Content from "./timeline-content.svelte";
import Description from "./timeline-description.svelte";
import Indicator from "./timeline-indicator.svelte";
import Item from "./timeline-item.svelte";
import Root from "./timeline-root.svelte";
import Separator from "./timeline-separator.svelte";
import TimelineShorthand from "./timeline-shorthand.svelte";
import Title from "./timeline-title.svelte";

export const Timeline = Object.assign(TimelineShorthand, {
  Content,
  Description,
  Indicator,
  Item,
  Root,
  Separator,
  Title,
});

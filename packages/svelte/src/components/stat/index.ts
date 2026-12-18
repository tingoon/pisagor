import StatShorthand from "./stat.svelte";
import Description from "./stat-description.svelte";
import Label from "./stat-label.svelte";
import Root from "./stat-root.svelte";
import Trend from "./stat-trend.svelte";
import Value from "./stat-value.svelte";

export const Stat = Object.assign(StatShorthand, {
  Description,
  Label,
  Root,
  Trend,
  Value,
});

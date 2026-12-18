import Bar from "./action-bar.svelte";
import BarBody from "./action-bar-body.svelte";
import BarClose from "./action-bar-close.svelte";
import BarContent from "./action-bar-content.svelte";
import BarPositioner from "./action-bar-positioner.svelte";
import BarRoot from "./action-bar-root.svelte";
import BarSeparator from "./action-bar-separator.svelte";
import BarTrigger from "./action-bar-trigger.svelte";
import BarValue from "./action-bar-value.svelte";
export const ActionBar = Object.assign(ActionBarShorthand, {
  Body: BarBody,
  Close: BarClose,
  Content: BarContent,
  Positioner: BarPositioner,
  Root: BarRoot,
  Separator: BarSeparator,
  Trigger: BarTrigger,
  Value: BarValue,
});

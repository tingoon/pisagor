import ActionBarShorthand from "./action-bar.svelte";
import Body from "./action-bar-body.svelte";
import Close from "./action-bar-close.svelte";
import Content from "./action-bar-content.svelte";
import Positioner from "./action-bar-positioner.svelte";
import Root from "./action-bar-root.svelte";
import Separator from "./action-bar-separator.svelte";
import Trigger from "./action-bar-trigger.svelte";
import Value from "./action-bar-value.svelte";

export const ActionBar = Object.assign(ActionBarShorthand, {
  Body,
  Close,
  Content,
  Positioner,
  Root,
  Separator,
  Trigger,
  Value,
});

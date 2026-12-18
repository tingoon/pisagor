import Actions from "./toolbar-actions.svelte";
import Description from "./toolbar-description.svelte";
import Heading from "./toolbar-heading.svelte";
import Root from "./toolbar-root.svelte";
import ToolbarShorthand from "./toolbar-shorthand.svelte";
import Title from "./toolbar-title.svelte";

export const Toolbar = Object.assign(ToolbarShorthand, {
  Actions,
  Description,
  Heading,
  Root,
  Title,
});

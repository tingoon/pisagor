import AlertShorthand from "./alert.svelte";
import Action from "./alert-action.svelte";
import Description from "./alert-description.svelte";
import Root from "./alert-root.svelte";
import Title from "./alert-title.svelte";

export const Alert = Object.assign(AlertShorthand, {
  Action,
  Description,
  Root,
  Title,
});

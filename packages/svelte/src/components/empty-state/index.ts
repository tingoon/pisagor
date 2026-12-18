import EmptyStateShorthand from "./empty-state.svelte";
import Actions from "./empty-state-actions.svelte";
import Description from "./empty-state-description.svelte";
import Media from "./empty-state-media.svelte";
import Root from "./empty-state-root.svelte";
import Title from "./empty-state-title.svelte";

export const EmptyState = Object.assign(EmptyStateShorthand, {
  Actions,
  Description,
  Media,
  Root,
  Title,
});

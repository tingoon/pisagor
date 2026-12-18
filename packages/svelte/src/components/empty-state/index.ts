import State from "./empty-state.svelte";
import StateActions from "./empty-state-actions.svelte";
import StateDescription from "./empty-state-description.svelte";
import StateMedia from "./empty-state-media.svelte";
import StateRoot from "./empty-state-root.svelte";
import StateTitle from "./empty-state-title.svelte";
export const EmptyState = Object.assign(EmptyStateShorthand, {
  Actions: StateActions,
  Description: StateDescription,
  Media: StateMedia,
  Root: StateRoot,
  Title: StateTitle,
});

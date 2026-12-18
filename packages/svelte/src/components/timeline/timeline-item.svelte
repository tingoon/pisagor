<script lang="ts">
  import type {
    TimelineItemContract,
    TimelineItemRootContract,
  } from "@pisagor/contracts";
  import type { HTMLAttributes } from "svelte/elements";
  import { withProvider } from "./timeline.context";

  type Props = HTMLAttributes<HTMLLIElement> &
    TimelineItemContract &
    TimelineItemRootContract;

  let { children, ...rest }: Props = $props();

  const root = withProvider(() => rest, {
    name: "Item",
    slot: "item",
  });
</script>

<li {...root.props}>{@render children?.()}</li>

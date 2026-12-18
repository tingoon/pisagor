<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { withProvider } from "./navbar.context";

  type Props = HTMLAttributes<HTMLElement>;

  let { children, ...rest }: Props = $props();
  const root = withProvider(() => rest, { name: "Root" });
</script>

<header {...root.props}>{@render children?.()}</header>

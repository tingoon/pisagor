<script lang="ts">
  import { Ark } from "@ark-ui/svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { withProvider } from "./link-box.context";

  type Props = HTMLAttributes<HTMLDivElement> & {
    children?: import("svelte").Snippet;
  };

  let { children, ...rest }: Props = $props();

  const root = withProvider(() => rest, { name: "Root" });
</script>

<Ark as="div" {...root.props}>
  {@render children?.()}
</Ark>

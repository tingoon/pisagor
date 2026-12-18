<script lang="ts">
  import type { ProgressRootContract } from "@pisagor/contracts";
  import {
    Progress as ProgressPrimitive,
    type ProgressRootProps,
  } from "@ark-ui/svelte";
  import { withProvider } from "./progress.context";

  type Props = ProgressRootProps & ProgressRootContract;

  let { children, ...rest }: Props = $props();
  const root = withProvider(() => rest, { name: "Root" });
</script>

<ProgressPrimitive.Root {...root.props}>
  {@render children?.()}
</ProgressPrimitive.Root>

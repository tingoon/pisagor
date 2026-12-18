<script lang="ts">
  import {
    Timer as TimerPrimitive,
    type TimerRootProps as ArkRootProps,
  } from "@ark-ui/svelte";
  import { withTimerProvider } from "./timer.context";

  type Props = ArkRootProps;

  let { children, ...rest }: Props = $props();
  const root = withTimerProvider(() => rest, { name: "Root" });
</script>

<TimerPrimitive.Root {...root.props}>
  {@render children?.()}
</TimerPrimitive.Root>

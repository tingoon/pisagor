<script lang="ts">
  import { useLocaleContext } from "@ark-ui/svelte";
  import type { Snippet } from "svelte";

  let {
    children,
    motion,
    part,
  }: { children?: Snippet; motion?: "disabled" | "enabled"; part: string } =
    $props();

  const locale = useLocaleContext();
</script>

<div
  {...{ [`data-provider-${part}`]: "" }}
  data-motion={motion}
  dir={locale().dir}
  style="display: contents"
>
  {@render children?.()}
</div>

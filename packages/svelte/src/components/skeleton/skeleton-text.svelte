<script lang="ts">
  import type { SkeletonRootContract } from "@pisagor/contracts";
  import { skeletonRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLDivElement> & {
    lines?: number;
  } & SkeletonRootContract & {
      recipe?: typeof skeletonRecipe;
    };

  let {
    lines = 2,
    size = "md",
    recipe = skeletonRecipe,
    class: className,
    ...rest
  }: Props = $props();

  const slots = $derived(recipe({ size }));
</script>

<div
  {...rest}
  class={slots.text({ class: cn(className) })}
  data-skeleton-text=""
>
  {#each Array.from({ length: lines }) as _, index (index)}
    <div class={slots.line()}></div>
  {/each}
</div>

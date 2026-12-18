<script lang="ts">
  import type { HighlightRootContract } from "@pisagor/contracts";
  import {
    Highlight as HighlightPrimitive,
    type HighlightProps as ArkHighlightProps,
  } from "@ark-ui/svelte";
  import { highlightRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";

  type Props = ArkHighlightProps &
    HighlightRootContract & {
      recipe?: typeof highlightRecipe;
    };

  let { recipe = highlightRecipe, class: className, ...rest }: Props = $props();
</script>

<HighlightPrimitive {...rest} class={recipe({ class: cn(className) })} />

<script lang="ts">
  import type { ItemRootContract } from "@pisagor/contracts";
  import { itemRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { ClassValue } from "svelte/elements";
  import Separator from "../separator.svelte";

  type Props = { class?: ClassValue } & ItemRootContract & {
      recipe?: typeof itemRecipe;
    };

  let { recipe = itemRecipe, class: className, ...rest }: Props = $props();

  const slots = $derived(recipe());
</script>

<Separator
  {...rest}
  class={slots.separator({ class: cn(className) })}
  data-item-separator=""
  orientation="horizontal"
/>

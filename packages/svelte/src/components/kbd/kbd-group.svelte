<script lang="ts">
  import type { KbdGroupRootContract } from "@pisagor/contracts";
  import { kbdGroupRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLElement> &
    KbdGroupRootContract & {
      children?: import("svelte").Snippet;
    } & {
      recipe?: typeof kbdGroupRecipe;
    };

  let {
    recipe = kbdGroupRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<div {...rest} class={recipe({ class: cn(className) })} data-kbd-group="">
  {@render children?.()}
</div>

<script lang="ts">
  import type { StatusRootContract } from "@pisagor/contracts";
  import { statusRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLElement> & {
    children?: import("svelte").Snippet;
  } & StatusRootContract & {
      recipe?: typeof statusRecipe;
    };

  let {
    recipe = statusRecipe,
    class: className,
    children,
    size,
    variant,
    ...rest
  }: Props = $props();
</script>

<span
  {...rest}
  class={recipe({ class: cn(className), size, variant })}
  data-status-indicator=""
  data-size={size}
>
  {@render children?.()}
</span>

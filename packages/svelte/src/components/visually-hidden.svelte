<script lang="ts">
  import type { VisuallyHiddenRootContract } from "@pisagor/contracts";
  import { visuallyHiddenRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLElement> &
    VisuallyHiddenRootContract & {
      children?: import("svelte").Snippet;
    } & {
      recipe?: typeof visuallyHiddenRecipe;
    };

  let {
    recipe = visuallyHiddenRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<span
  {...rest}
  class={recipe({ class: cn(className) })}
  data-visually-hidden-root=""
>
  {@render children?.()}
</span>

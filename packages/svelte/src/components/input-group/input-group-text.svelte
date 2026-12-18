<script lang="ts">
  import { inputGroupTextRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLSpanElement> & {
    children?: import("svelte").Snippet;
  } & {
    recipe?: typeof inputGroupTextRecipe;
  };

  let {
    recipe = inputGroupTextRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<span
  {...rest}
  class={recipe({ class: cn(className) })}
  data-input-group-text=""
>
  {@render children?.()}
</span>

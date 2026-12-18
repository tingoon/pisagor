<script lang="ts">
  import type {
    AspectRatioRootContract,
    AspectRatioContract,
  } from "@pisagor/contracts";
  import { aspectRatioRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLElement> &
    AspectRatioRootContract & {
      children?: import("svelte").Snippet;
    } & AspectRatioContract & {
      recipe?: typeof aspectRatioRecipe;
    };

  let {
    ratio,
    style,
    recipe = aspectRatioRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<div
  {...rest}
  class={recipe({ class: cn(className) })}
  data-aspect-ratio-root=""
  style={ratio === undefined ? style : `--ratio: ${ratio}; ${style ?? ""}`}
>
  {@render children?.()}
</div>

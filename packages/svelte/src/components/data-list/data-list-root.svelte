<script lang="ts">
  import type { DataListRootContract } from "@pisagor/contracts";
  import { dataListRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLDListElement> &
    DataListRootContract & {
      children?: import("svelte").Snippet;
      orientation?: "horizontal" | "vertical";
    } & {
      recipe?: typeof dataListRecipe;
    };

  let {
    orientation = "horizontal",
    children,
    recipe = dataListRecipe,
    class: className,
    ...rest
  }: Props = $props();
</script>

<dl
  {...rest}
  class={recipe({ class: cn(className) })}
  data-orientation={orientation}
  data-data-list-root=""
>
  {@render children?.()}
</dl>

<script lang="ts">
  import type { FrameRootContract } from "@pisagor/contracts";
  import { frameRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";

  import { setSurfaceContext } from "../surface/surface.context";
  import { Context } from "./frame.context";

  type Props = HTMLAttributes<HTMLDivElement> & {
    children?: import("svelte").Snippet;
  } & FrameRootContract & {
      recipe?: typeof frameRecipe;
    };

  let {
    children,
    size = "md",
    recipe = frameRecipe,
    class: className,
    ...rest
  }: Props = $props();

  const slots = $derived(recipe({ size }));

  setSurfaceContext({ depth: 0, variant: "secondary" });
  Context.set({
    get slots() {
      return slots;
    },
  });
</script>

<div {...rest} class={slots.root({ class: cn(className) })} data-frame-root="">
  {@render children?.()}
</div>

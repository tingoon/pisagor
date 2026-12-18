<script lang="ts">
  import type { CollapsibleRootContract } from "@pisagor/contracts";
  import {
    Collapsible as CollapsiblePrimitive,
    type CollapsibleRootProps,
  } from "@ark-ui/svelte";
  import { collapsibleRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import { Context } from "./collapsible.context";

  type Props = CollapsibleRootProps &
    CollapsibleRootContract & {
      recipe?: typeof collapsibleRecipe;
    };

  let {
    lazyMount,
    unmountOnExit,
    children,
    collapsedHeight,
    recipe = collapsibleRecipe,
    class: className,
    ...rest
  }: Props = $props();

  const slots = $derived(recipe());

  Context.set({
    get slots() {
      return slots;
    },
  });
</script>

<CollapsiblePrimitive.Root
  {...rest}
  class={slots.root({ class: cn(className) })}
  {collapsedHeight}
  data-partial-collapse={collapsedHeight ? "" : undefined}
  lazyMount={collapsedHeight ? false : lazyMount}
  unmountOnExit={collapsedHeight ? false : unmountOnExit}
>
  {@render children?.()}
</CollapsiblePrimitive.Root>

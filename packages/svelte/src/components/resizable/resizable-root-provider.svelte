<script lang="ts">
  import type { ResizableRootContract } from "@pisagor/contracts";
  import {
    Splitter as SplitterPrimitive,
    type SplitterRootProviderProps,
  } from "@ark-ui/svelte";
  import { resizableRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import { Context } from "./resizable.context";

  type Props = SplitterRootProviderProps &
    ResizableRootContract & {
      recipe?: typeof resizableRecipe;
    };

  let {
    children,
    recipe = resizableRecipe,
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

<SplitterPrimitive.RootProvider
  {...rest}
  class={slots.root({ class: cn(className) })}
>
  {@render children?.()}
</SplitterPrimitive.RootProvider>

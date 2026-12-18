<script lang="ts">
  import type { ContextMenuRootContract } from "@pisagor/contracts";
  import {
    Menu as MenuPrimitive,
    type MenuContextTriggerProps,
  } from "@ark-ui/svelte";
  import { contextMenuRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";

  type Props = MenuContextTriggerProps &
    ContextMenuRootContract & {
      recipe?: typeof contextMenuRecipe;
    };

  let {
    recipe = contextMenuRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<MenuPrimitive.ContextTrigger
  {...rest}
  class={recipe({ class: cn(className) })}
>
  {@render children?.()}
</MenuPrimitive.ContextTrigger>

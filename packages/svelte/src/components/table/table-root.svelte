<script lang="ts">
  import type { TableRootContract } from "@pisagor/contracts";
  import { tableRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";

  import { Context } from "./table.context";

  type Props = HTMLAttributes<HTMLTableElement> & {
    isHoverable?: boolean;
    variant?: "plain" | "striped";
  } & TableRootContract & {
      recipe?: typeof tableRecipe;
    };

  let {
    variant = "plain",
    isHoverable = true,
    size = "md",
    recipe = tableRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const slots = $derived(recipe({ size }));
  Context.set({
    get slots() {
      return slots;
    },
  });
</script>

<div class={slots.wrapper()} data-table-wrapper="">
  <table
    {...rest}
    class={slots.root({ class: cn(className) })}
    data-hoverable={isHoverable}
    data-table-root=""
    data-variant={variant}
  >
    {@render children?.()}
  </table>
</div>

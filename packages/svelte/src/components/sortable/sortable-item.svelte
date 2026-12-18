<script lang="ts">
  import type { SortableItemRootContract } from "@pisagor/contracts";
  import { sortableItemRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";
  import { setSortableItemContext, useSortable } from "./sortable.context";

  type Props = HTMLAttributes<HTMLLIElement> &
    SortableItemRootContract & {
      value: string;
    } & {
      recipe?: typeof sortableItemRecipe;
    };

  let {
    value,
    children,
    recipe = sortableItemRecipe,
    class: className,
    ...rest
  }: Props = $props();

  const sortable = useSortable();
  const itemProps = $derived(sortable.getItemProps(value));
  const isDragging = $derived(sortable.activeId === value);
  const slots = $derived(recipe());

  setSortableItemContext({
    get id() {
      return value;
    },
    get isDragging() {
      return isDragging;
    },
    get slots() {
      return slots;
    },
  });
</script>

<li
  {...rest}
  {...itemProps}
  class={slots.root({ class: cn(className), disabled: sortable.disabled })}
  data-sortable-item=""
>
  {@render children?.()}
</li>

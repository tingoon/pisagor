<script lang="ts">
  import { Ark } from "@ark-ui/svelte";
  import type { ItemRootContract } from "@pisagor/contracts";
  import { itemRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLAttributes } from "svelte/elements";

  import { setItemContext } from "./item.context";
  import { useItemGroup } from "./item-group.context";

  type Props = HTMLAttributes<HTMLDivElement> & {
    children?: import("svelte").Snippet;
  } & ItemRootContract & {
      recipe?: typeof itemRecipe;
    };

  let {
    variant: variantProp,
    children,
    size,
    recipe = itemRecipe,
    class: className,
    ...rest
  }: Props = $props();

  const group = useItemGroup();
  const variant = $derived(variantProp ?? group?.variant ?? "default");
  const slots = $derived(recipe({ size }));

  setItemContext({
    get slots() {
      return slots;
    },
    get variant() {
      return variant;
    },
  });
</script>

<Ark
  as="div"
  {...rest}
  class={slots.root({ class: cn(className), variant })}
  data-item-root=""
  data-variant={variant}
>
  {@render children?.()}
</Ark>

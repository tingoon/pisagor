<script lang="ts">
  import { Ark } from "@ark-ui/svelte";
  import type { MenuItemRootContract } from "@pisagor/contracts";
  import { menuItemRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import { useStyles } from "./menu.context";

  type Props = Omit<HTMLButtonAttributes, "type"> & {
    children?: Snippet;
    type?: "button" | "reset" | "submit";
  } & MenuItemRootContract & {
      recipe?: typeof menuItemRecipe;
    };

  let {
    variant = "default",
    type = "button",
    recipe = menuItemRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const styles = useStyles();
  const slots = $derived(styles.slots);
</script>

<li class={slots.wrapper()} data-menu-item-wrapper="">
  <Ark
    as="button"
    {...rest}
    class={cn(recipe({ variant }), className)}
    data-menu-item=""
    data-variant={variant}
    {type}
  >
    {@render children?.()}
  </Ark>
</li>

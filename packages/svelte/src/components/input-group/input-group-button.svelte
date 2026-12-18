<script lang="ts">
  import type { InputGroupButtonRootContract } from "@pisagor/contracts";
  import { inputGroupButtonRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import Button from "../button.svelte";

  type Props = Omit<
    import("svelte").ComponentProps<typeof Button>,
    "size" | "recipe"
  > &
    InputGroupButtonRootContract & {
      recipe?: typeof inputGroupButtonRecipe;
    };

  let {
    size = "xs",
    variant = "ghost",
    recipe = inputGroupButtonRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<Button
  {...rest}
  class={recipe({ class: cn(className), size })}
  data-input-group-button=""
  data-size={size}
  {variant}
>
  {@render children?.()}
</Button>

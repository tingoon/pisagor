<script lang="ts">
  import {
    Toggle as TogglePrimitive,
    type ToggleRootProps,
  } from "@ark-ui/svelte";
  import type { ToggleRootContract } from "@pisagor/contracts";
  import {
    type ButtonVariantProps,
    buttonRecipe,
    toggleRecipe,
  } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";

  type Props = ToggleRootProps & {
    /**
     * The variant of the toggle
     *
     * @defaultValue "ghost"
     */
    variant?: Extract<ButtonVariantProps["variant"], "outline" | "ghost">;
    /** Called with the pressed state when the toggle changes. */
    onValueChange?: (value: boolean) => void;
    buttonRecipe?: typeof buttonRecipe;
  } & ToggleRootContract & {
      recipe?: typeof toggleRecipe;
    };

  let {
    size = "md",
    variant = "ghost",
    onPressedChange,
    onValueChange,
    recipe = toggleRecipe,
    buttonRecipe: buttonRecipeProp = buttonRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();

  function handlePressedChange(pressed: boolean) {
    onPressedChange?.(pressed);
    onValueChange?.(pressed);
  }
</script>

<TogglePrimitive.Root
  {...rest}
  class={cn(
    buttonRecipeProp({ clickEffect: false, variant }).base(),
    recipe({ size }),
    className,
  )}
  onPressedChange={onPressedChange || onValueChange
    ? handlePressedChange
    : undefined}
>
  {@render children?.()}
</TogglePrimitive.Root>

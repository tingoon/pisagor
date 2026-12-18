<script lang="ts">
  import type { RadioGroupRootContract } from "@pisagor/contracts";
  import {
    RadioGroup as RadioGroupPrimitive,
    type RadioGroupRootProps as ArkRadioGroupRootProps,
  } from "@ark-ui/svelte";
  import { radioGroupRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";

  type Props = Omit<ArkRadioGroupRootProps, "onValueChange"> &
    RadioGroupRootContract & {
      children?: import("svelte").Snippet;
      onValueChange?: (value: string | null) => void;
    } & {
      recipe?: typeof radioGroupRecipe;
    };

  let {
    children,
    onValueChange,
    recipe = radioGroupRecipe,
    class: className,
    ...rest
  }: Props = $props();

  function handleValueChange(
    details: Parameters<
      NonNullable<ArkRadioGroupRootProps["onValueChange"]>
    >[0],
  ) {
    onValueChange?.(details.value);
  }
</script>

<RadioGroupPrimitive.Root
  {...rest}
  class={recipe({ class: cn(className) })}
  onValueChange={onValueChange ? handleValueChange : undefined}
>
  {@render children?.()}
</RadioGroupPrimitive.Root>

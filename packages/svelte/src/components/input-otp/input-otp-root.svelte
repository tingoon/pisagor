<script lang="ts">
  import {
    PinInput as PinInputPrimitive,
    type PinInputRootProps,
  } from "@ark-ui/svelte";
  import type { InputOtpRootContract } from "@pisagor/contracts";
  import { inputOtpRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import { setInputOTPContext } from "./input-otp.context";

  type Props = Omit<PinInputRootProps, "onValueChange"> & {
    children?: import("svelte").Snippet;
    onValueChange?: (value: string[]) => void;
    size?: "sm" | "md" | "lg";
    variant?: "primary" | "secondary";
  } & InputOtpRootContract & {
      recipe?: typeof inputOtpRecipe;
    };

  let {
    children,
    otp = true,
    placeholder,
    onValueChange,
    recipe = inputOtpRecipe,
    class: className,
    size,
    variant,
    ...rest
  }: Props = $props();

  const slots = $derived(recipe({ size: size ?? "md" }));

  setInputOTPContext({
    get size() {
      return size;
    },
    get slots() {
      return slots;
    },
    get variant() {
      return variant;
    },
  });

  function handleValueChange(
    details: Parameters<NonNullable<PinInputRootProps["onValueChange"]>>[0],
  ) {
    onValueChange?.(details.value);
  }
</script>

<PinInputPrimitive.Root
  {...rest}
  class={slots.root({ class: cn(className) })}
  onValueChange={onValueChange ? handleValueChange : undefined}
  {otp}
  placeholder={placeholder ?? ""}
>
  {@render children?.()}
  <PinInputPrimitive.HiddenInput />
</PinInputPrimitive.Root>

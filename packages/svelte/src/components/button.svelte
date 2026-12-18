<script lang="ts">
  import { Ark } from "@ark-ui/svelte";
  import type { ButtonRootContract } from "@pisagor/contracts";
  import { buttonRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import Spinner from "./spinner.svelte";

  type Props = Omit<HTMLButtonAttributes, "disabled" | "type"> &
    ButtonRootContract & {
      children?: import("svelte").Snippet;
      disabled?: boolean | null;
      type?: "button" | "reset" | "submit" | null;
    } & {
      recipe?: typeof buttonRecipe;
    };

  let {
    clickEffect = true,
    loading = false,
    pill = false,
    size = "md",
    variant = "default",
    disabled = false,
    type = "button",
    recipe = buttonRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const slots = $derived(recipe({ clickEffect, loading, pill, size, variant }));
</script>

<Ark
  as="button"
  {...rest}
  aria-busy={loading || undefined}
  class={slots.root({ class: cn(className) })}
  data-button-root=""
  data-size={size}
  data-state={loading ? "loading" : "idle"}
  data-variant={variant}
  disabled={Boolean(disabled || loading)}
  type={type ?? "button"}
>
  {#if loading}
    <span aria-hidden="true" class={slots.hidden()}>
      {@render children?.()}
    </span>
    <span class={slots.srOnly()}> {@render children?.()} </span>
    <span class={slots.spinner()}>
      <Spinner aria-hidden="true" />
    </span>
  {:else}
    {@render children?.()}
  {/if}
</Ark>

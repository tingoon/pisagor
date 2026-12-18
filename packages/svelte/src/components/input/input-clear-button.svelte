<script lang="ts">
  import { XIcon } from "phosphor-svelte";
  import type { ClassValue } from "svelte/elements";
  import InputGroupButton from "../input-group/input-group-button.svelte";
  import { useLocale } from "../provider/context";

  const { m } = useLocale();

  type Props = {
    class?: ClassValue;
    onClear: () => void;
  };

  let {
    onClear,
    class: className,
    children,
    ...rest
  }: Props & { children?: import("svelte").Snippet } = $props();
</script>

<InputGroupButton
  aria-label={m("inputClearButton.clear")}
  {...rest}
  class={className}
  data-input-clear-button=""
  onclick={onClear}
  size="icon-xs"
  type="button"
  variant="ghost"
>
  {#if children}
    {@render children()}
  {:else}
    <XIcon />
  {/if}
</InputGroupButton>

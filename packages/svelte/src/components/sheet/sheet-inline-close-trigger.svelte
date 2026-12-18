<script lang="ts">
  import {
    Dialog as DialogPrimitive,
    type DialogCloseTriggerProps,
  } from "@ark-ui/svelte";
  import { withContext } from "./sheet.context";

  let { children, ...rest }: DialogCloseTriggerProps = $props();
  const part = withContext(() => rest, {
    defaultProps: { "data-scope": "dialog" },
    name: "InlineCloseTrigger",
    slot: "inlineCloseTrigger",
  });
</script>

<DialogPrimitive.CloseTrigger {...part.props}>
  {@render children?.()}
</DialogPrimitive.CloseTrigger>

<script lang="ts">
  import { cn } from "@pisagor/utils";
  import type { Action } from "svelte/action";
  import type { HTMLAttributes } from "svelte/elements";
  import { useRichTextEditorState } from "./rich-text-editor.context";

  let { class: className, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
  const ctx = useRichTextEditorState();

  const register: Action<HTMLDivElement> = (node) => {
    ctx.registerHost(node);

    return {
      destroy() {
        ctx.registerHost(null);
      },
    };
  };
</script>

<div
  {...rest}
  class={ctx.slots.content({ class: cn(className) })}
  data-rich-text-editor-content=""
  use:register
></div>

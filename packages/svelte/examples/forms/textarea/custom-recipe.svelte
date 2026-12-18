<script lang="ts">
  import { textareaRecipe } from "@pisagor/recipes";
  import { Textarea } from "@pisagor/svelte";
  import { tv } from "tailwind-variants";

  const brandTextareaRecipe = tv({
    extend: textareaRecipe,
    slots: {
      clearableRoot: "caret-emerald-600",
    },
    variants: {},
  });
</script>

<Textarea placeholder="Write a message…" recipe={brandTextareaRecipe} />

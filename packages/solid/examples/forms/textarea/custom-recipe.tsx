import { textareaRecipe } from "@pisagor/recipes";
import { Textarea } from "@pisagor/solid";
import { tv } from "tailwind-variants";

const brandTextareaRecipe = tv({
  extend: textareaRecipe,
  slots: {
    clearableRoot: "caret-emerald-600",
  },
  variants: {},
});

export function CustomRecipe() {
  return (
    <Textarea placeholder="Write a message…" recipe={brandTextareaRecipe} />
  );
}

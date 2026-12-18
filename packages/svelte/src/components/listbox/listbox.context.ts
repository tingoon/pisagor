import { listboxItemRecipe, listboxRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const {
  Context,
  Context: ListboxStylesContext,
  useStyles,
  withContext: withListboxContext,
} = createSlotContext({
  name: "Listbox",
  recipe: listboxRecipe,
});

export const {
  withContext: withListboxItemContext,
  withProvider: withListboxItemProvider,
} = createSlotContext({
  name: "Listbox",
  recipe: listboxItemRecipe,
});

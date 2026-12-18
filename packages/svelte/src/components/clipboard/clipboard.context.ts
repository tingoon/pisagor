import { clipboardRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { Context, withContext } = createSlotContext({
  name: "Clipboard",
  recipe: clipboardRecipe,
});

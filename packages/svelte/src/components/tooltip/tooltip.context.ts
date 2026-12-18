import { tooltipRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { Context, withContext, withProvider } = createSlotContext({
  name: "Tooltip",
  recipe: tooltipRecipe,
});

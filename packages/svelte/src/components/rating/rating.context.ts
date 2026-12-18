import { ratingRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { withContext, withProvider } = createSlotContext({
  name: "Rating",
  recipe: ratingRecipe,
});

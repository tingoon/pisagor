import { switchRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { withContext, withProvider } = createSlotContext({
  name: "Switch",
  recipe: switchRecipe,
});

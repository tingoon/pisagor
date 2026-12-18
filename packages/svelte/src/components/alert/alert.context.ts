import { alertRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { useStyles, withContext, withProvider } = createSlotContext({
  name: "Alert",
  recipe: alertRecipe,
});

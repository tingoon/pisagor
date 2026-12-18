import { checkboxRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { useStyles, withContext, withProvider } = createSlotContext({
  name: "Checkbox",
  recipe: checkboxRecipe,
});

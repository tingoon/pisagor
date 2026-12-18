import { selectRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { Context, useStyles, withContext } = createSlotContext({
  name: "Select",
  recipe: selectRecipe,
});

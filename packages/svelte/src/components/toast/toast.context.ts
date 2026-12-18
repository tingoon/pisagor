import { toastItemRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { useStyles, withProvider } = createSlotContext({
  name: "Toast",
  recipe: toastItemRecipe,
});

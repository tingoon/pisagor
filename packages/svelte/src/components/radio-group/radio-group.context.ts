import { radioGroupItemRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { withContext, withProvider } = createSlotContext({
  name: "RadioGroup",
  recipe: radioGroupItemRecipe,
});

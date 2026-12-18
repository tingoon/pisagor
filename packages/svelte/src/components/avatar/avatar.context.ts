import { avatarRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { withContext, withProvider } = createSlotContext({
  name: "Avatar",
  recipe: avatarRecipe,
});

import { avatarGroupRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { withContext, withProvider } = createSlotContext({
  name: "AvatarGroup",
  recipe: avatarGroupRecipe,
});

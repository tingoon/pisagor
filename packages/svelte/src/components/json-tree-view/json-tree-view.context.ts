import { jsonTreeViewRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { withContext, withProvider } = createSlotContext({
  name: "JsonTreeView",
  recipe: jsonTreeViewRecipe,
});

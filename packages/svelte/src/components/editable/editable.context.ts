import { editableRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { useStyles, withContext, withProvider } = createSlotContext({
  name: "Editable",
  recipe: editableRecipe,
});

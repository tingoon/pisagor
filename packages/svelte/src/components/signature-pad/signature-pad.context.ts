import { signaturePadRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { useStyles, withContext, withProvider } = createSlotContext({
  name: "SignaturePad",
  recipe: signaturePadRecipe,
});

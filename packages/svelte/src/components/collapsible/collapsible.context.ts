import { collapsibleRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { Context, useStyles, withContext, withProvider } =
  createSlotContext({
    name: "Collapsible",
    recipe: collapsibleRecipe,
  });

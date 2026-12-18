import { dataListItemRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { Context, useStyles, withContext, withProvider } =
  createSlotContext({
    name: "DataList",
    recipe: dataListItemRecipe,
  });

import { emptyStateRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { Context, useStyles, withContext, withProvider } =
  createSlotContext({
    name: "EmptyState",
    recipe: emptyStateRecipe,
  });

import { dropdownMenuItemRecipe, dropdownMenuRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { Context, useStyles, withContext, withProvider } =
  createSlotContext({
    name: "DropdownMenu",
    recipe: dropdownMenuRecipe,
  });

export const { withContext: withItemContext, withProvider: withItemProvider } =
  createSlotContext({
    name: "DropdownMenu",
    recipe: dropdownMenuItemRecipe,
  });

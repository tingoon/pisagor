import { menuRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { Context, useStyles, withContext, withProvider } =
  createSlotContext({
    name: "Menu",
    recipe: menuRecipe,
  });

/** Context key: true inside `Menu.List`, so separators render as `<li>`. */
export const MENU_INSIDE_LIST = Symbol("MenuInsideList");

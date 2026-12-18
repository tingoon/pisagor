import { imageCropperRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { Context, useStyles, withContext, withProvider } =
  createSlotContext({
    name: "ImageCropper",
    recipe: imageCropperRecipe,
  });

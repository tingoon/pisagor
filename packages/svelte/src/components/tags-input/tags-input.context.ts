import { tagsInputItemRecipe, tagsInputRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const {
  Context,
  Context: TagsInputStylesContext,
  useStyles: useTagsInput,
  withContext: withTagsInputContext,
  withProvider: withTagsInputProvider,
} = createSlotContext({
  name: "TagsInput",
  recipe: tagsInputRecipe,
});

export const {
  Context: TagsInputItemStylesContext,
  useStyles: useTagsInputItem,
  withContext: withTagsInputItemContext,
  withProvider: withTagsInputItemProvider,
} = createSlotContext({
  name: "TagsInput",
  recipe: tagsInputItemRecipe,
});

import { accordionItemRecipe, accordionRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const {
  Context: AccordionStylesContext,
  withProvider: withAccordionProvider,
} = createSlotContext({
  name: "Accordion",
  recipe: accordionRecipe,
});

export const {
  Context,
  useStyles,
  withContext,
  withProvider: withItemProvider,
} = createSlotContext({
  name: "Accordion",
  recipe: accordionItemRecipe,
});

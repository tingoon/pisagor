import { stepsItemRecipe, stepsRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const {
  Context,
  Context: StepsStylesContext,
  useStyles: useSteps,
  withContext: withStepsContext,
  withProvider: withStepsProvider,
} = createSlotContext({
  name: "Steps",
  recipe: stepsRecipe,
});

export const {
  Context: StepsItemStylesContext,
  useStyles: useStepsItem,
  withContext: withStepsItemContext,
  withProvider: withStepsItemProvider,
} = createSlotContext({
  name: "Steps",
  recipe: stepsItemRecipe,
});

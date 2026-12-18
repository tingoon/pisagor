import { timerItemGroupRecipe, timerRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const {
  Context,
  Context: TimerStylesContext,
  useStyles: useTimer,
  withContext: withTimerContext,
  withProvider: withTimerProvider,
} = createSlotContext({
  name: "Timer",
  recipe: timerRecipe,
});

export const {
  Context: TimerItemGroupStylesContext,
  useStyles: useTimerItemGroup,
  withContext: withTimerItemGroupContext,
  withProvider: withTimerItemGroupProvider,
} = createSlotContext({
  name: "Timer",
  recipe: timerItemGroupRecipe,
});

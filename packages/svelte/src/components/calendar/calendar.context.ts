import { calendarRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const { Context, useStyles, withContext, withProvider } =
  createSlotContext({
    name: "Calendar",
    recipe: calendarRecipe,
  });

/** Compat for Calendar root / DatePicker. Prefer `Context.set` / `withProvider`. */
export function setCalendarSlotsContext(value: {
  slots: ReturnType<typeof calendarRecipe>;
}) {
  Context.set({
    get slots() {
      return value.slots;
    },
  });
}

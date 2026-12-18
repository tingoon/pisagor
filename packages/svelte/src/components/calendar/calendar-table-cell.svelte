<script lang="ts">
  import type { CalendarTableCellRootContract } from "@pisagor/contracts";
  import {
    DatePicker as CalendarPrimitive,
    type DatePickerTableCellProps,
    type DatePickerTableCellTriggerProps,
  } from "@ark-ui/svelte";
  import { calendarTableCellRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";

  type Props = Omit<DatePickerTableCellTriggerProps, "value"> &
    Pick<DatePickerTableCellProps, "value" | "visibleRange"> &
    CalendarTableCellRootContract & {
      recipe?: typeof calendarTableCellRecipe;
    };

  let {
    value,
    visibleRange,
    recipe = calendarTableCellRecipe,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const slots = $derived(recipe());
</script>

<CalendarPrimitive.TableCell class={slots.root()} {value} {visibleRange}>
  <CalendarPrimitive.TableCellTrigger
    {...rest}
    class={slots.trigger({ class: cn(className) })}
  >
    {@render children?.()}
  </CalendarPrimitive.TableCellTrigger>
</CalendarPrimitive.TableCell>

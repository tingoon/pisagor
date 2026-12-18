import {
  DatePicker as ArkDatePicker,
  parseDate as arkParseDate,
} from "@ark-ui/react/date-picker";
import { CaretDownIcon } from "@phosphor-icons/react";
import type { CalendarTableCellRootContract } from "@pisagor/contracts";
import { calendarRecipe, calendarTableCellRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";
import { Button, type ButtonProps } from "./button";
import { useLocale } from "./provider/context";

interface CalendarWeekDaysProps extends ArkDatePicker.TableHeadProps {
  /**
   * The format of the week days
   *
   * @defaultValue "narrow"
   */
  format?: "narrow" | "short" | "long";
}

interface CalendarTableNextMonthProps extends ArkDatePicker.TableBodyProps {
  /**
   * The number of months to offset
   *
   * @defaultValue 1
   */
  months?: number;
}

// #region Anatomy
const {
  Context: CalendarSlotsContext,
  withContext,
  withProvider,
  useSlots,
} = createSlotContext({
  name: "Calendar",
  recipe: calendarRecipe,
});

export { CalendarSlotsContext };

export const parseDate = arkParseDate;

const getWeekRowKey = (
  week: Array<{
    year: number;

    month: number;

    day: number;
  }>,
) => week.map((day) => `${day.year}-${day.month}-${day.day}`).join("/");

const RootBase = withProvider(ArkDatePicker.Root, "root");

function Root({ children, ...rest }: ComponentProps<typeof RootBase>) {
  return (
    <RootBase {...rest} inline>
      {children}
    </RootBase>
  );
}

const Control = withContext(ArkDatePicker.Control, "control");

const Label = withContext(ArkDatePicker.Label, "label");

function Trigger(props: ArkDatePicker.TriggerProps) {
  return <ArkDatePicker.Trigger {...props} />;
}

function PresetTrigger(props: ArkDatePicker.PresetTriggerProps) {
  return <ArkDatePicker.PresetTrigger {...props} />;
}

const ViewDate = withContext(ArkDatePicker.RangeText, {
  slot: "viewDate",
  name: "ViewDate",
  part: "range-text",
});

function TodayTrigger({
  size = "lg",
  variant = "outline",
  ...rest
}: ButtonProps) {
  const { m } = useLocale();

  return (
    <CalendarContext>
      {(calendar) => (
        <Button
          {...rest}
          data-calendar-today-trigger=""
          onClick={() => calendar.selectToday()}
          size={size}
          variant={variant}
        >
          {m("calendar.today")}
        </Button>
      )}
    </CalendarContext>
  );
}

function ClearTrigger(props: ArkDatePicker.ClearTriggerProps) {
  return <ArkDatePicker.ClearTrigger {...props} />;
}

const MonthSelectBase = withContext(ArkDatePicker.MonthSelect, {
  slot: "monthSelect",
  name: "MonthSelect",
  part: "select",
});

const YearSelectBase = withContext(ArkDatePicker.YearSelect, {
  slot: "yearSelect",
  name: "YearSelect",
  part: "select",
});

function YearSelect({ className, ...rest }: ArkDatePicker.YearSelectProps) {
  const slots = useSlots();

  return (
    <div className={slots.selectWrapper()} data-calendar-year-select-wrapper="">
      <YearSelectBase {...rest} className={className} />
      <CaretDownIcon
        className={slots.selectIcon()}
        data-calendar-year-select-icon=""
      />
    </div>
  );
}

function MonthSelect({ className, ...rest }: ArkDatePicker.MonthSelectProps) {
  const slots = useSlots();

  return (
    <div
      className={slots.selectWrapper()}
      data-calendar-month-select-wrapper=""
    >
      <MonthSelectBase {...rest} className={className} />
      <CaretDownIcon
        className={slots.selectIcon()}
        data-calendar-month-select-icon=""
      />
    </div>
  );
}

const View = withContext(ArkDatePicker.View, "view");

function CalendarContext(props: ArkDatePicker.ContextProps) {
  return <ArkDatePicker.Context {...props} />;
}

const ViewControl = withContext(ArkDatePicker.ViewControl, "viewControl");

const PrevTriggerBase = withContext(ArkDatePicker.PrevTrigger, "prevTrigger");

/**
 * Previous trigger with a localized default `aria-label`; pass your button /
 * icon.
 */
function PrevTrigger(props: ArkDatePicker.PrevTriggerProps) {
  const { m } = useLocale();

  return (
    <PrevTriggerBase aria-label={m("calendar.previousMonth")} {...props} />
  );
}

const NextTriggerBase = withContext(ArkDatePicker.NextTrigger, "nextTrigger");

/** Next trigger with a localized default `aria-label`; pass your button / icon. */
function NextTrigger(props: ArkDatePicker.NextTriggerProps) {
  const { m } = useLocale();

  return <NextTriggerBase aria-label={m("calendar.nextMonth")} {...props} />;
}

const Table = withContext(ArkDatePicker.Table, "table");

function WeekDays({ format = "narrow", ...rest }: CalendarWeekDaysProps) {
  return (
    <CalendarContext>
      {(calendar) => (
        <TableHead {...rest}>
          <TableRow>
            {calendar.weekDays.map((weekDay) => (
              <TableHeader key={weekDay.short}>{weekDay[format]}</TableHeader>
            ))}
          </TableRow>
        </TableHead>
      )}
    </CalendarContext>
  );
}

function TableDays({ tabIndex, ...rest }: ArkDatePicker.TableBodyProps) {
  return (
    <CalendarContext>
      {(calendar) => (
        <TableBody {...rest}>
          {calendar.weeks.map((week) => (
            <TableRow key={getWeekRowKey(week)}>
              {week.map((day) => (
                <TableCell
                  key={day.day}
                  tabIndex={tabIndex ?? undefined}
                  value={day}
                >
                  {day.day}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      )}
    </CalendarContext>
  );
}

function TableNextMonth({
  tabIndex,
  months = 1,
  ...rest
}: CalendarTableNextMonthProps) {
  return (
    <CalendarContext>
      {(calendar) => {
        const offset = calendar.getOffset({ months });

        return (
          <TableBody {...rest}>
            {offset.weeks.map((week) => (
              <TableRow key={getWeekRowKey(week)}>
                {week.map((day) => (
                  <TableCell
                    key={day.day}
                    tabIndex={tabIndex ?? undefined}
                    value={day}
                    visibleRange={offset.visibleRange}
                  >
                    {day.day}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        );
      }}
    </CalendarContext>
  );
}

function TableHead(props: ArkDatePicker.TableHeadProps) {
  return <ArkDatePicker.TableHead {...props} />;
}

const TableRow = withContext(ArkDatePicker.TableRow, "tableRow");

const TableHeader = withContext(ArkDatePicker.TableHeader, "tableHeader");

function TableBody(props: ArkDatePicker.TableBodyProps) {
  return <ArkDatePicker.TableBody {...props} />;
}

function TableCell({
  value,
  visibleRange,
  recipe = calendarTableCellRecipe,
  className,
  ...rest
}: ArkDatePicker.TableCellProps & CalendarTableCellRootContract) {
  const slots = recipe();

  return (
    <ArkDatePicker.TableCell
      className={slots.root({ className })}
      value={value}
      visibleRange={visibleRange}
    >
      <ArkDatePicker.TableCellTrigger {...rest} className={slots.trigger()} />
    </ArkDatePicker.TableCell>
  );
}
// #endregion

export const Calendar = Object.assign(Root, {
  ClearTrigger,
  Context: CalendarContext,
  Control,
  Label,
  MonthSelect,
  NextTrigger,
  PresetTrigger,
  PrevTrigger,
  Table,
  TableBody,
  TableCell,
  TableDays,
  TableHead,
  TableHeader,
  TableNextMonth,
  TableRow,
  TodayTrigger,
  Trigger,
  View,
  ViewControl,
  ViewDate,
  WeekDays,
  YearSelect,
});

import {
  DatePicker as ArkDatePicker,
  parseDate as arkParseDate,
} from "@ark-ui/react/date-picker";
import type {
  DatePickerClearTriggerProps,
  DatePickerContextProps,
  DatePickerMonthSelectProps,
  DatePickerNextTriggerProps,
  DatePickerPresetTriggerProps,
  DatePickerPrevTriggerProps,
  DatePickerRootProps,
  DatePickerTableBodyProps,
  DatePickerTableCellProps,
  DatePickerTableHeadProps,
  DatePickerTriggerProps,
  DatePickerYearSelectProps,
} from "@ark-ui/react/date-picker";
import { CaretDownIcon } from "@phosphor-icons/react";
import type {
  CalendarRootContract,
  CalendarTableCellRootContract,
} from "@pisagor/contracts";
import { calendarRecipe, calendarTableCellRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../internal";
import { Button, type ButtonProps } from "./button";
import { useLocale } from "./provider/context";

// #region Context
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
// #endregion

// #region Types

type CalendarTriggerProps = DatePickerTriggerProps;

type CalendarPresetTriggerProps = DatePickerPresetTriggerProps;

type CalendarClearTriggerProps = DatePickerClearTriggerProps;

type CalendarYearSelectProps = DatePickerYearSelectProps;

type CalendarMonthSelectProps = DatePickerMonthSelectProps;

type CalendarContextProps = DatePickerContextProps;

type CalendarPrevTriggerProps = DatePickerPrevTriggerProps;

type CalendarNextTriggerProps = DatePickerNextTriggerProps;

type CalendarTableHeadProps = DatePickerTableHeadProps;

type CalendarTableCellProps = DatePickerTableCellProps &
  CalendarTableCellRootContract;

interface CalendarWeekDaysProps extends CalendarTableHeadProps {
  /**
   * The format of the week days
   *
   * @defaultValue "narrow"
   */
  format?: "narrow" | "short" | "long";
}

type CalendarTableBodyProps = DatePickerTableBodyProps;

interface CalendarTableNextMonthProps extends CalendarTableBodyProps {
  /**
   * The number of months to offset
   *
   * @defaultValue 1
   */
  months?: number;
}

type CalendarRootProps = DatePickerRootProps & CalendarRootContract;

type CalendarProps = CalendarRootProps;
// #endregion

// #region Anatomy
export const parseDate = arkParseDate;

const getWeekRowKey = (
  week: Array<{
    year: number;

    month: number;

    day: number;
  }>,
) => week.map((day) => `${day.year}-${day.month}-${day.day}`).join("/");

const RootBase = withProvider(ArkDatePicker.Root, "root");

function Root({ children, ...rest }: CalendarProps) {
  return (
    <RootBase {...rest} inline>
      {children}
    </RootBase>
  );
}

const Control = withContext(ArkDatePicker.Control, "control");

const Label = withContext(ArkDatePicker.Label, "label");

function Trigger(props: CalendarTriggerProps) {
  return <ArkDatePicker.Trigger {...props} />;
}

function PresetTrigger(props: CalendarPresetTriggerProps) {
  return <ArkDatePicker.PresetTrigger {...props} />;
}

const ViewDate = withContext(ArkDatePicker.RangeText, {
  slot: "rangeText",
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
          data-part="today-trigger"
          data-scope="calendar"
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

function ClearTrigger(props: CalendarClearTriggerProps) {
  return <ArkDatePicker.ClearTrigger {...props} />;
}

const MonthSelectBase = withContext(ArkDatePicker.MonthSelect, {
  slot: "select",
  name: "MonthSelect",
  part: "select",
});

const YearSelectBase = withContext(ArkDatePicker.YearSelect, {
  slot: "select",
  name: "YearSelect",
  part: "select",
});

function YearSelect({ className, ...rest }: CalendarYearSelectProps) {
  const slots = useSlots();

  return (
    <div
      className={slots.selectWrapper()}
      data-part="year-select-wrapper"
      data-scope="calendar"
    >
      <YearSelectBase {...rest} className={className} />
      <CaretDownIcon
        className={slots.selectIcon()}
        data-part="year-select-icon"
        data-scope="calendar"
      />
    </div>
  );
}

function MonthSelect({ className, ...rest }: CalendarMonthSelectProps) {
  const slots = useSlots();

  return (
    <div
      className={slots.selectWrapper()}
      data-part="month-select-wrapper"
      data-scope="calendar"
    >
      <MonthSelectBase {...rest} className={className} />
      <CaretDownIcon
        className={slots.selectIcon()}
        data-part="month-select-icon"
        data-scope="calendar"
      />
    </div>
  );
}

const View = withContext(ArkDatePicker.View, "view");

function CalendarContext(props: CalendarContextProps) {
  return <ArkDatePicker.Context {...props} />;
}

const ViewControl = withContext(ArkDatePicker.ViewControl, "viewControl");

const PrevTriggerBase = withContext(ArkDatePicker.PrevTrigger, "prevTrigger");

/**
 * Previous trigger with a localized default `aria-label`; pass your button /
 * icon.
 */
function PrevTrigger(props: CalendarPrevTriggerProps) {
  const { m } = useLocale();

  return (
    <PrevTriggerBase aria-label={m("calendar.previousMonth")} {...props} />
  );
}

const NextTriggerBase = withContext(ArkDatePicker.NextTrigger, "nextTrigger");

/** Next trigger with a localized default `aria-label`; pass your button / icon. */
function NextTrigger(props: CalendarNextTriggerProps) {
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

function TableDays({ tabIndex, ...rest }: CalendarTableBodyProps) {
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

function TableHead(props: CalendarTableHeadProps) {
  return <ArkDatePicker.TableHead {...props} />;
}

const TableRow = withContext(ArkDatePicker.TableRow, "tableRow");

const TableHeader = withContext(ArkDatePicker.TableHeader, "tableHeader");

function TableBody(props: CalendarTableBodyProps) {
  return <ArkDatePicker.TableBody {...props} />;
}

function TableCell({
  value,
  visibleRange,
  recipe = calendarTableCellRecipe,
  className,
  ...rest
}: CalendarTableCellProps) {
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

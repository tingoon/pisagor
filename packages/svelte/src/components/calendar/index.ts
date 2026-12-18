import { DatePicker as CalendarPrimitive, parseDate } from "@ark-ui/svelte";
import {
  setCalendarSlotsContext,
  useStyles as useCalendar,
} from "./calendar.context";
import ClearTrigger from "./calendar-clear-trigger.svelte";
import Control from "./calendar-control.svelte";
import Label from "./calendar-label.svelte";
import MonthSelect from "./calendar-month-select.svelte";
import NextTrigger from "./calendar-next-trigger.svelte";
import PresetTrigger from "./calendar-preset-trigger.svelte";
import PrevTrigger from "./calendar-prev-trigger.svelte";
import Root from "./calendar-root.svelte";
import Table from "./calendar-table.svelte";
import TableBody from "./calendar-table-body.svelte";
import TableCell from "./calendar-table-cell.svelte";
import TableDays from "./calendar-table-days.svelte";
import TableHead from "./calendar-table-head.svelte";
import TableHeader from "./calendar-table-header.svelte";
import TableNextMonth from "./calendar-table-next-month.svelte";
import TableRow from "./calendar-table-row.svelte";
import TodayTrigger from "./calendar-today-trigger.svelte";
import Trigger from "./calendar-trigger.svelte";
import View from "./calendar-view.svelte";
import ViewControl from "./calendar-view-control.svelte";
import ViewDate from "./calendar-view-date.svelte";
import WeekDays from "./calendar-week-days.svelte";
import YearSelect from "./calendar-year-select.svelte";

export { parseDate, setCalendarSlotsContext, useCalendar };

export const Calendar = Object.assign(Root, {
  ClearTrigger,
  Context: CalendarPrimitive.Context,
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

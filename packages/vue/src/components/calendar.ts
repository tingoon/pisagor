import {
  DatePicker as DatePickerPrimitive,
  type UseDatePickerContext,
  parseDate as arkParseDate,
} from "@ark-ui/vue";
import { PhCaretDown } from "@phosphor-icons/vue";
import type { CalendarRootContract } from "@pisagor/contracts";
import { calendarRecipe, calendarTableCellRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { defineComponent, h, type PropType, type UnwrapRef } from "vue";
import { type ClassValue, createSlotContext } from "../internal";
import { Button, type ButtonProps } from "./button";
import { useLocale } from "./provider/context";

// #region Anatomy
const {
  provideStyles: provideCalendarStyles,
  useStyles,
  withContext,
  withProvider,
} = createSlotContext({
  name: "Calendar",
  recipe: calendarRecipe,
});

/**
 * Lets `DatePicker` provide calendar slots so `Calendar.*` parts work inside
 * `DatePicker.Content` (React parity).
 */
export { provideCalendarStyles };
// #endregion

type ArkPart = Parameters<typeof h>[0];
type CalendarApi = UnwrapRef<UseDatePickerContext>;
type CalendarDay = CalendarApi["weeks"][number][number];

// #region Types
interface CalendarWeekDaysProps {
  /**
   * The format of the week days
   *
   * @defaultValue "narrow"
   */
  format?: "narrow" | "short" | "long";
}

interface CalendarTableNextMonthProps {
  /**
   * The number of months to offset
   *
   * @defaultValue 1
   */
  months?: number;
  tabIndex?: number | string;
}

export interface CalendarProps extends CalendarRootContract {
  class?: unknown;
}
export const parseDate = arkParseDate;

const getWeekRowKey = (week: CalendarDay[]) =>
  week.map((day) => `${day.year}-${day.month}-${day.day}`).join("/");

const RootBase = withProvider<CalendarProps>(DatePickerPrimitive.Root, {
  name: "Root",
});

const Root = defineComponent({
  inheritAttrs: false,
  name: "Calendar.Root",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    lazyMount: { default: true, type: Boolean },
    unmountOnExit: { default: true, type: Boolean },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        RootBase,
        {
          ...attrs,
          class: props.class,
          inline: true,
          lazyMount: props.lazyMount,
          unmountOnExit: props.unmountOnExit,
        },
        slots,
      );
  },
});

const Control = defineComponent({
  inheritAttrs: false,
  name: "Calendar.Control",
  setup(_props, { attrs, slots }) {
    const styles = useStyles();

    return () =>
      h(
        DatePickerPrimitive.Control as ArkPart,
        { ...attrs, class: styles.slots.control() },
        slots,
      );
  },
});

const Label = defineComponent({
  inheritAttrs: false,
  name: "Calendar.Label",
  setup(_props, { attrs, slots }) {
    const styles = useStyles();

    return () =>
      h(
        DatePickerPrimitive.Label as ArkPart,
        { ...attrs, class: styles.slots.label() },
        slots,
      );
  },
});

const Trigger = defineComponent({
  inheritAttrs: false,
  name: "Calendar.Trigger",
  setup(_, { attrs, slots }) {
    return () => h(DatePickerPrimitive.Trigger as ArkPart, { ...attrs }, slots);
  },
});

export const PresetTrigger = defineComponent({
  inheritAttrs: false,
  name: "Calendar.PresetTrigger",
  setup(_, { attrs, slots }) {
    return () =>
      h(DatePickerPrimitive.PresetTrigger as ArkPart, { ...attrs }, slots);
  },
});

export const ViewDate = defineComponent({
  inheritAttrs: false,
  name: "Calendar.ViewDate",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs }) {
    const styles = useStyles();

    return () =>
      h(DatePickerPrimitive.RangeText as ArkPart, {
        ...attrs,
        class: cn(styles.slots.rangeText(), props.class),
      });
  },
});

export const TodayTrigger = defineComponent({
  inheritAttrs: false,
  name: "Calendar.TodayTrigger",
  props: {
    size: { default: "lg", type: String as PropType<ButtonProps["size"]> },
    variant: {
      default: "outline",
      type: String as PropType<ButtonProps["variant"]>,
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(CalendarContext, null, {
        default: (calendar: CalendarApi) =>
          h(
            Button as ArkPart,
            {
              ...attrs,
              "data-part": "today-trigger",
              "data-scope": "calendar",
              onClick: () => calendar.selectToday(),
              size: props.size,
              variant: props.variant,
            },
            () => "Today",
          ),
      });
  },
});

export const ClearTrigger = defineComponent({
  inheritAttrs: false,
  name: "Calendar.ClearTrigger",
  setup(_, { attrs, slots }) {
    return () =>
      h(DatePickerPrimitive.ClearTrigger as ArkPart, { ...attrs }, slots);
  },
});

const YearSelectBase = withContext(DatePickerPrimitive.YearSelect, {
  name: "YearSelect",
  part: "select",
  slot: "yearSelect",
});

const MonthSelectBase = withContext(DatePickerPrimitive.MonthSelect, {
  name: "MonthSelect",
  part: "select",
  slot: "monthSelect",
});

export const YearSelect = defineComponent({
  inheritAttrs: false,
  name: "Calendar.YearSelect",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs }) {
    const styles = useStyles();

    return () =>
      h(
        "div",
        {
          class: styles.slots.selectWrapper(),
          "data-part": "year-select-wrapper",
          "data-scope": "calendar",
        },
        [
          h(YearSelectBase, {
            ...attrs,
            class: props.class,
          }),
          h(PhCaretDown, {
            "aria-hidden": true,
            class: styles.slots.selectIcon(),
            "data-part": "year-select-icon",
            "data-scope": "calendar",
          }),
        ],
      );
  },
});

export const MonthSelect = defineComponent({
  inheritAttrs: false,
  name: "Calendar.MonthSelect",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs }) {
    const styles = useStyles();

    return () =>
      h(
        "div",
        {
          class: styles.slots.selectWrapper(),
          "data-part": "month-select-wrapper",
          "data-scope": "calendar",
        },
        [
          h(MonthSelectBase, {
            ...attrs,
            class: props.class,
          }),
          h(PhCaretDown, {
            "aria-hidden": true,
            class: styles.slots.selectIcon(),
            "data-part": "month-select-icon",
            "data-scope": "calendar",
          }),
        ],
      );
  },
});

export const View = defineComponent({
  inheritAttrs: false,
  name: "Calendar.View",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useStyles();

    return () =>
      h(
        DatePickerPrimitive.View as ArkPart,
        { ...attrs, class: cn(styles.slots.view(), props.class) },
        slots,
      );
  },
});

export const CalendarContext = defineComponent({
  inheritAttrs: false,
  name: "Calendar.Context",
  setup(_, { attrs, slots }) {
    return () =>
      h(
        DatePickerPrimitive.Context as ArkPart,
        { ...attrs },
        { default: slots.default },
      );
  },
});

export const ViewControl = defineComponent({
  inheritAttrs: false,
  name: "Calendar.ViewControl",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useStyles();

    return () =>
      h(
        DatePickerPrimitive.ViewControl as ArkPart,
        {
          ...attrs,
          class: cn(styles.slots.viewControl(), props.class),
        },
        slots,
      );
  },
});

const PrevTriggerBase = withContext(DatePickerPrimitive.PrevTrigger, {
  name: "PrevTrigger",
});

/**
 * Previous trigger with a localized default `aria-label`; pass your button /
 * icon.
 */
export const PrevTrigger = defineComponent({
  inheritAttrs: false,
  name: "Calendar.PrevTrigger",
  setup(_props, { attrs, slots }) {
    const { m } = useLocale();

    return () =>
      h(
        PrevTriggerBase,
        { "aria-label": m("calendar.previousMonth"), ...attrs },
        slots,
      );
  },
});

const NextTriggerBase = withContext(DatePickerPrimitive.NextTrigger, {
  name: "NextTrigger",
});

/** Next trigger with a localized default `aria-label`; pass your button / icon. */
export const NextTrigger = defineComponent({
  inheritAttrs: false,
  name: "Calendar.NextTrigger",
  setup(_props, { attrs, slots }) {
    const { m } = useLocale();

    return () =>
      h(
        NextTriggerBase,
        { "aria-label": m("calendar.nextMonth"), ...attrs },
        slots,
      );
  },
});

export const Table = defineComponent({
  inheritAttrs: false,
  name: "Calendar.Table",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useStyles();

    return () =>
      h(
        DatePickerPrimitive.Table as ArkPart,
        {
          ...attrs,
          class: cn(styles.slots.table(), props.class),
        },
        slots,
      );
  },
});

export const WeekDays = defineComponent({
  inheritAttrs: false,
  name: "Calendar.WeekDays",
  props: {
    format: {
      default: "narrow",
      type: String as PropType<CalendarWeekDaysProps["format"]>,
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(CalendarContext, null, {
        default: (calendar: CalendarApi) =>
          h(TableHead, { ...attrs }, () =>
            h(TableRow, null, () =>
              calendar.weekDays.map((weekDay) =>
                h(
                  TableHeader,
                  { key: weekDay.short },
                  () => weekDay[props.format ?? "narrow"],
                ),
              ),
            ),
          ),
      });
  },
});

export const TableDays = defineComponent({
  inheritAttrs: false,
  name: "Calendar.TableDays",
  props: {
    tabIndex: {
      default: undefined,
      type: [Number, String] as PropType<number | string | undefined>,
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(CalendarContext, null, {
        default: (calendar: CalendarApi) =>
          h(TableBody, { ...attrs }, () =>
            calendar.weeks.map((week) =>
              h(TableRow, { key: getWeekRowKey(week) }, () =>
                week.map((day) =>
                  h(
                    TableCell,
                    {
                      key: day.day,
                      tabIndex: props.tabIndex ?? undefined,
                      value: day,
                    },
                    () => day.day,
                  ),
                ),
              ),
            ),
          ),
      });
  },
});

export const TableNextMonth = defineComponent({
  inheritAttrs: false,
  name: "Calendar.TableNextMonth",
  props: {
    months: {
      default: 1,
      type: Number as PropType<CalendarTableNextMonthProps["months"]>,
    },
    tabIndex: {
      default: undefined,
      type: [Number, String] as PropType<number | string | undefined>,
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(CalendarContext, null, {
        default: (calendar: CalendarApi) => {
          const offset = calendar.getOffset({ months: props.months ?? 1 });

          return h(TableBody, { ...attrs }, () =>
            offset.weeks.map((week) =>
              h(TableRow, { key: getWeekRowKey(week) }, () =>
                week.map((day) =>
                  h(
                    TableCell,
                    {
                      key: day.day,
                      tabIndex: props.tabIndex ?? undefined,
                      value: day,
                      visibleRange: offset.visibleRange,
                    },
                    () => day.day,
                  ),
                ),
              ),
            ),
          );
        },
      });
  },
});

export const TableHead = defineComponent({
  inheritAttrs: false,
  name: "Calendar.TableHead",
  setup(_, { attrs, slots }) {
    return () =>
      h(DatePickerPrimitive.TableHead as ArkPart, { ...attrs }, slots);
  },
});

export const TableRow = defineComponent({
  inheritAttrs: false,
  name: "Calendar.TableRow",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useStyles();

    return () =>
      h(
        DatePickerPrimitive.TableRow as ArkPart,
        {
          ...attrs,
          class: cn(styles.slots.tableRow(), props.class),
        },
        slots,
      );
  },
});

export const TableHeader = defineComponent({
  inheritAttrs: false,
  name: "Calendar.TableHeader",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useStyles();

    return () =>
      h(
        DatePickerPrimitive.TableHeader as ArkPart,
        {
          ...attrs,
          class: cn(styles.slots.tableHeader(), props.class),
        },
        slots,
      );
  },
});

export const TableBody = defineComponent({
  inheritAttrs: false,
  name: "Calendar.TableBody",
  setup(_, { attrs, slots }) {
    return () =>
      h(DatePickerPrimitive.TableBody as ArkPart, { ...attrs }, slots);
  },
});

export const TableCell = defineComponent({
  inheritAttrs: false,
  name: "Calendar.TableCell",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    value: { required: true, type: null as unknown as PropType<CalendarDay> },
    visibleRange: {
      default: undefined,
      type: null as unknown as PropType<
        CalendarApi["visibleRange"] | undefined
      >,
    },
  },
  setup(props, { attrs, slots: children }) {
    return () => {
      const slots = calendarTableCellRecipe();

      return h(
        DatePickerPrimitive.TableCell as ArkPart,
        {
          class: slots.root(),
          value: props.value,
          visibleRange: props.visibleRange,
        },
        () =>
          h(
            DatePickerPrimitive.TableCellTrigger as ArkPart,
            {
              ...attrs,
              class: slots.trigger({
                class: props.class as string | undefined,
              }),
            },
            children.default,
          ),
      );
    };
  },
});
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

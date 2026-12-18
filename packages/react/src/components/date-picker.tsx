import type { DatePickerRootContract } from "@pisagor/contracts";
import {
  DatePicker as ArkDatePicker,
  useDatePickerContext,
} from "@ark-ui/react/date-picker";
import { Portal } from "@ark-ui/react/portal";
import {
  CalendarIcon,
  CaretLeftIcon,
  CaretRightIcon,
  ClockIcon,
  XIcon,
} from "@phosphor-icons/react";
import { calendarRecipe, datePickerRecipe } from "@pisagor/recipes";
import { createContext, type ReactNode, use } from "react";
import { type FormControlVariant } from "../internal";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { Calendar, CalendarSlotsContext } from "./calendar";
import type { InputProps } from "./input";
import { InputGroup } from "./input-group";
import { useLocale } from "./provider/context";
import { useFormControlSurface } from "./surface/use-form-control-surface";

export type DatePickerInputProps = ArkDatePicker.InputProps & {
  recipe?: typeof datePickerRecipe;
};

export type DatePickerTimeInputProps = Omit<
  InputProps,
  "clearable" | "recipe"
> &
  DatePickerRootContract;

export interface DatePickerRootProps
  extends
    Omit<ArkDatePicker.RootProps, "onValueChange">,
    DatePickerRootContract {
  /** Visual shell variant. Defaults to `primary`. */
  variant?: FormControlVariant;
  onValueChange?: (value: DatePickerRootProps["value"]) => void;
  /**
   * Calendar style recipe. Defaults to `calendarRecipe` from
   * `@pisagor/recipes/calendar`.
   *
   * @defaultValue calendarRecipe
   */
  calendarRecipe?: typeof calendarRecipe;
}

// #region Anatomy
const {
  Context: DatePickerSlotsContext,
  withContext,
  useClassNames,
  useSlots,
} = createSlotContext({
  name: "DatePicker",
  recipe: datePickerRecipe,
});

const VariantContext = createContext<"primary" | "secondary" | undefined>(
  undefined,
);
VariantContext.displayName = "VariantContext";

function Root({
  variant,
  children,
  onValueChange,
  recipe = datePickerRecipe,
  calendarRecipe: calendarRecipeProp = calendarRecipe,
  ...rest
}: DatePickerRootProps) {
  const slots = recipe();
  const calendarResolved = {
    surfaceVariant: useFormControlSurface(),
    variant,
  };
  const calendarSlots = calendarRecipeProp(calendarResolved);

  return (
    <DatePickerSlotsContext value={{ slots, variants: {} as never }}>
      <VariantContext value={variant}>
        <CalendarSlotsContext
          value={{ slots: calendarSlots, variants: calendarResolved as never }}
        >
          <ArkDatePicker.Root
            {...rest}
            inline={false}
            onValueChange={
              onValueChange
                ? (details) => onValueChange(details.value)
                : undefined
            }
          >
            {children}
          </ArkDatePicker.Root>
        </CalendarSlotsContext>
      </VariantContext>
    </DatePickerSlotsContext>
  );
}

const Control = withContext(ArkDatePicker.Control, "control");

const Trigger = withContext(ArkDatePicker.Trigger, "trigger");

const Input = withContext(ArkDatePicker.Input, "input");

const ClearTrigger = withContext(ArkDatePicker.ClearTrigger, "clearTrigger");

const Positioner = withContext(ArkDatePicker.Positioner, "positioner");

const Content = withContext(ArkDatePicker.Content, "content");

const ValueText = withContext(ArkDatePicker.ValueText, "valueText");

const PresetTrigger = Calendar.PresetTrigger;

/** Native time field styled to match the picker. Not an Ark part. */
function TimeInput({
  defaultValue,
  disabled,
  readOnly,
  value,
  id,
  ref,
  onChange,
  className,
  recipe = datePickerRecipe,
  variant,
  ...rest
}: DatePickerTimeInputProps) {
  const styles = use(DatePickerSlotsContext);
  const contextVariant = use(VariantContext);
  const slots = styles?.slots ?? recipe();

  return (
    <InputGroup {...rest} variant={variant ?? contextVariant}>
      <InputGroup.Addon>
        <ClockIcon />
      </InputGroup.Addon>
      <InputGroup.Input
        className={slots.timer({ className })}
        defaultValue={defaultValue}
        disabled={disabled}
        id={id}
        onChange={onChange}
        readOnly={readOnly}
        ref={ref}
        step="1"
        type="time"
        value={value}
      />
    </InputGroup>
  );
}
// #endregion

// #region Shorthand
/** Month/year navigation and day grid used by the shorthand. */
function DefaultCalendar() {
  return (
    <>
      <Calendar.ViewControl>
        <Calendar.PrevTrigger
          render={
            <Button size="icon-md" variant="ghost">
              <CaretLeftIcon aria-hidden className="rtl:rotate-180" />
            </Button>
          }
        />
        <Calendar.MonthSelect />
        <Calendar.YearSelect />
        <Calendar.NextTrigger
          render={
            <Button size="icon-md" variant="ghost">
              <CaretRightIcon aria-hidden className="rtl:rotate-180" />
            </Button>
          }
        />
      </Calendar.ViewControl>
      <Calendar.Table>
        <Calendar.WeekDays />
        <Calendar.TableDays />
      </Calendar.Table>
    </>
  );
}

/** Clear button; hidden when there is nothing to clear. */
function ShorthandClearTrigger() {
  const { m } = useLocale();
  const api = useDatePickerContext();

  if (api.disabled || api.readOnly || api.value.length === 0) {
    return null;
  }

  return (
    <ClearTrigger
      render={
        <InputGroup.Button
          aria-label={m("datePicker.clear")}
          size="icon-xs"
          type="button"
          variant="ghost"
        >
          <XIcon />
        </InputGroup.Button>
      }
    />
  );
}

export interface DatePickerProps extends DatePickerRootProps {
  /** Calendar content; defaults to month/year navigation and the day grid. */
  children?: ReactNode;
  /**
   * Whether to show a clear button when a date is selected.
   *
   * @defaultValue false
   */
  clearable?: boolean;
  /** Props forwarded to the text input. */
  inputProps?: Omit<
    InputProps,
    "clearable" | "placeholder" | "size" | "variant"
  >;
  /** Input placeholder. */
  placeholder?: string;
  /** Input size. */
  size?: InputProps["size"];
}

function DatePickerShorthand({
  children,
  clearable = false,
  inputProps,
  placeholder,
  size,
  variant,
  ...rest
}: DatePickerProps) {
  const { m } = useLocale();

  return (
    <Root {...rest} variant={variant}>
      <ShorthandField
        clearable={clearable}
        inputProps={inputProps}
        openLabel={m("datePicker.openCalendar")}
        placeholder={placeholder}
        size={size}
        variant={variant}
      />

      <Portal>
        <Positioner>
          <Content>{children ?? <DefaultCalendar />}</Content>
        </Positioner>
      </Portal>
    </Root>
  );
}

function ShorthandField({
  clearable,
  inputProps,
  openLabel,
  placeholder,
  size,
  variant,
}: Pick<
  DatePickerProps,
  "clearable" | "inputProps" | "placeholder" | "size" | "variant"
> & { openLabel: string }) {
  const classNames = useClassNames();
  const slots = useSlots();

  return (
    <Control>
      <InputGroup size={size} variant={variant}>
        <Input
          render={
            <InputGroup.Input {...inputProps} placeholder={placeholder} />
          }
        />

        <InputGroup.Addon align="inline-end">
          {clearable && <ShorthandClearTrigger />}

          <Trigger
            render={
              <InputGroup.Button
                aria-label={openLabel}
                size="icon-xs"
                type="button"
                variant="ghost"
              >
                <CalendarIcon
                  aria-hidden
                  className={slots.icon({ className: classNames?.icon })}
                />
              </InputGroup.Button>
            }
          />
        </InputGroup.Addon>
      </InputGroup>
    </Control>
  );
}
// #endregion

export const DatePicker = Object.assign(DatePickerShorthand, {
  ClearTrigger,
  Content,
  Control,
  Input,
  Positioner,
  PresetTrigger,
  Root,
  TimeInput,
  Trigger,
  ValueText,
});

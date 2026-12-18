import DatePickerShorthand from "./date-picker.svelte";
import ClearTrigger from "./date-picker-clear-trigger.svelte";
import Content from "./date-picker-content.svelte";
import Control from "./date-picker-control.svelte";
import Input from "./date-picker-input.svelte";
import Positioner from "./date-picker-positioner.svelte";
import PresetTrigger from "./date-picker-preset-trigger.svelte";
import Root from "./date-picker-root.svelte";
import TimeInput from "./date-picker-time-input.svelte";
import Trigger from "./date-picker-trigger.svelte";
import ValueText from "./date-picker-value-text.svelte";

export type {
  DatePickerClearTriggerProps,
  DatePickerContentProps,
  DatePickerControlProps,
  DatePickerPositionerProps,
  DatePickerPresetTriggerProps,
  DatePickerTriggerProps,
  DatePickerValueTextProps,
} from "@ark-ui/svelte";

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

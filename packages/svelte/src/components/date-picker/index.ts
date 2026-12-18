import Picker from "./date-picker.svelte";
import PickerClearTrigger from "./date-picker-clear-trigger.svelte";
import PickerContent from "./date-picker-content.svelte";
import PickerControl from "./date-picker-control.svelte";
import PickerInput from "./date-picker-input.svelte";
import PickerPositioner from "./date-picker-positioner.svelte";
import PickerPresetTrigger from "./date-picker-preset-trigger.svelte";
import PickerRoot from "./date-picker-root.svelte";
import PickerTimeInput from "./date-picker-time-input.svelte";
import PickerTrigger from "./date-picker-trigger.svelte";
import PickerValueText from "./date-picker-value-text.svelte";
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
  ClearTrigger: PickerClearTrigger,
  Content: PickerContent,
  Control: PickerControl,
  Input: PickerInput,
  Positioner: PickerPositioner,
  PresetTrigger: PickerPresetTrigger,
  Root: PickerRoot,
  TimeInput: PickerTimeInput,
  Trigger: PickerClearTrigger,
  ValueText: PickerValueText,
});

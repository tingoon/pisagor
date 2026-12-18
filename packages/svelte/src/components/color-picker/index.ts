import { parseColor } from "@ark-ui/svelte";
import Picker from "./color-picker.svelte";
import PickerArea from "./color-picker-area.svelte";
import PickerAreaBackground from "./color-picker-area-background.svelte";
import PickerAreaThumb from "./color-picker-area-thumb.svelte";
import PickerChannelSlider from "./color-picker-channel-slider.svelte";
import PickerChannelSliderLabel from "./color-picker-channel-slider-label.svelte";
import PickerChannelSliderThumb from "./color-picker-channel-slider-thumb.svelte";
import PickerChannelSliderTrack from "./color-picker-channel-slider-track.svelte";
import PickerChannelSliderValueText from "./color-picker-channel-slider-value-text.svelte";
import PickerClearTrigger from "./color-picker-clear-trigger.svelte";
import PickerContent from "./color-picker-content.svelte";
import PickerControl from "./color-picker-control.svelte";
import PickerEyeDropperTrigger from "./color-picker-eye-dropper-trigger.svelte";
import PickerFormatSelect from "./color-picker-format-select.svelte";
import PickerFormatTrigger from "./color-picker-format-trigger.svelte";
import PickerInput from "./color-picker-input.svelte";
import PickerLabel from "./color-picker-label.svelte";
import PickerPositioner from "./color-picker-positioner.svelte";
import PickerRoot from "./color-picker-root.svelte";
import PickerSwatch from "./color-picker-swatch.svelte";
import PickerSwatchGroup from "./color-picker-swatch-group.svelte";
import PickerSwatchIndicator from "./color-picker-swatch-indicator.svelte";
import PickerSwatchPreview from "./color-picker-swatch-preview.svelte";
import PickerSwatchTrigger from "./color-picker-swatch-trigger.svelte";
import PickerTransparencyGrid from "./color-picker-transparency-grid.svelte";
import PickerTrigger from "./color-picker-trigger.svelte";
import PickerValueSwatch from "./color-picker-value-swatch.svelte";
import PickerValueText from "./color-picker-value-text.svelte";
import PickerView from "./color-picker-view.svelte";
export type {
  ColorPickerAreaBackgroundProps,
  ColorPickerAreaThumbProps,
  ColorPickerChannelInputProps,
  ColorPickerChannelSliderLabelProps,
  ColorPickerChannelSliderProps,
  ColorPickerChannelSliderThumbProps,
  ColorPickerChannelSliderTrackProps,
  ColorPickerChannelSliderValueTextProps,
  ColorPickerContentProps,
  ColorPickerControlProps,
  ColorPickerEyeDropperTriggerProps,
  ColorPickerFormatSelectProps,
  ColorPickerFormatTriggerProps,
  ColorPickerLabelProps,
  ColorPickerPositionerProps,
  ColorPickerSwatchGroupProps,
  ColorPickerSwatchIndicatorProps,
  ColorPickerSwatchProps,
  ColorPickerSwatchTriggerProps,
  ColorPickerTransparencyGridProps,
  ColorPickerTriggerProps,
  ColorPickerValueSwatchProps,
  ColorPickerValueTextProps,
  ColorPickerViewProps,
} from "@ark-ui/svelte";
export { parseColor };

export const ColorPicker = Object.assign(ColorPickerShorthand, {
  ChannelInput: Input,
});

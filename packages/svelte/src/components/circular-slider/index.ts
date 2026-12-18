import { AngleSlider as AngleSliderPrimitive } from "@ark-ui/svelte";
import Slider from "./circular-slider.svelte";
import SliderControl from "./circular-slider-control.svelte";
import SliderLabel from "./circular-slider-label.svelte";
import SliderMarker from "./circular-slider-marker.svelte";
import SliderMarkerGroup from "./circular-slider-marker-group.svelte";
import SliderRing from "./circular-slider-ring.svelte";
import SliderRoot from "./circular-slider-root.svelte";
import SliderThumb from "./circular-slider-thumb.svelte";
import SliderValueText from "./circular-slider-value-text.svelte";
export type {
  AngleSliderControlProps as CircularSliderControlProps,
  AngleSliderHiddenInputProps as CircularSliderHiddenInputProps,
  AngleSliderLabelProps as CircularSliderLabelProps,
  AngleSliderMarkerGroupProps as CircularSliderMarkerGroupProps,
  AngleSliderMarkerProps as CircularSliderMarkerProps,
  AngleSliderThumbProps as CircularSliderThumbProps,
  AngleSliderValueTextProps as CircularSliderValueTextProps,
} from "@ark-ui/svelte";

export const CircularSlider = Object.assign(CircularSliderShorthand, {
  Context: AngleSliderPrimitive,
  HiddenInput: AngleSliderPrimitive,
});

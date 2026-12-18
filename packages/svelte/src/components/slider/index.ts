import SliderShorthand from "./slider.svelte";
import Control from "./slider-control.svelte";
import Header from "./slider-header.svelte";
import Label from "./slider-label.svelte";
import Marker from "./slider-marker.svelte";
import MarkerGroup from "./slider-marker-group.svelte";
import MarkerLabel from "./slider-marker-label.svelte";
import MarkerTick from "./slider-marker-tick.svelte";
import Range from "./slider-range.svelte";
import Root from "./slider-root.svelte";
import Thumb from "./slider-thumb.svelte";
import Track from "./slider-track.svelte";
import ValueText from "./slider-value-text.svelte";

export const Slider = Object.assign(SliderShorthand, {
  Control,
  Header,
  Label,
  Marker,
  MarkerGroup,
  MarkerLabel,
  MarkerTick,
  Range,
  Root,
  Thumb,
  Track,
  ValueText,
});

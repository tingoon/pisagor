import { Switch as SwitchPrimitive } from "@ark-ui/svelte";
import SwitchShorthand from "./switch.svelte";
import Control from "./switch-control.svelte";
import Root from "./switch-root.svelte";
import Thumb from "./switch-thumb.svelte";

export type {
  SwitchControlProps,
  SwitchHiddenInputProps,
  SwitchThumbProps,
} from "@ark-ui/svelte";

export const Switch = Object.assign(SwitchShorthand, {
  Control,
  HiddenInput: SwitchPrimitive.HiddenInput,
  Root,
  Thumb,
});

import { Checkbox as CheckboxPrimitive } from "@ark-ui/svelte";
import CheckboxShorthand from "./checkbox.svelte";
import Control from "./checkbox-control.svelte";
import Group from "./checkbox-group.svelte";
import Indicator from "./checkbox-indicator.svelte";
import Label from "./checkbox-label.svelte";
import Root from "./checkbox-root.svelte";

export type { CheckboxCheckedState } from "@ark-ui/svelte";

export const Checkbox = Object.assign(CheckboxShorthand, {
  Control,
  Group,
  HiddenInput: CheckboxPrimitive.HiddenInput,
  Indicator,
  Label,
  Root,
});

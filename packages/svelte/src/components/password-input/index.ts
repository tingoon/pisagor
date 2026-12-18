import PasswordInputShorthand from "./password-input.svelte";
import Control from "./password-input-control.svelte";
import Indicator from "./password-input-indicator.svelte";
import Input from "./password-input-input.svelte";
import Label from "./password-input-label.svelte";
import Root from "./password-input-root.svelte";
import VisibilityTrigger from "./password-input-visibility-trigger.svelte";

export type {
  PasswordInputControlProps,
  PasswordInputIndicatorProps,
  PasswordInputInputProps,
  PasswordInputLabelProps,
  PasswordInputVisibilityTriggerProps,
} from "@ark-ui/svelte";

export const PasswordInput = Object.assign(PasswordInputShorthand, {
  Control,
  Indicator,
  Input,
  Label,
  Root,
  VisibilityTrigger,
});

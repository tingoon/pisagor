import Input from "./password-input.svelte";
import InputControl from "./password-input-control.svelte";
import InputIndicator from "./password-input-indicator.svelte";
import InputInput from "./password-input-input.svelte";
import InputLabel from "./password-input-label.svelte";
import InputRoot from "./password-input-root.svelte";
import InputVisibilityTrigger from "./password-input-visibility-trigger.svelte";
export type {
  PasswordInputControlProps,
  PasswordInputIndicatorProps,
  PasswordInputInputProps,
  PasswordInputLabelProps,
  PasswordInputVisibilityTriggerProps,
} from "@ark-ui/svelte";

export const PasswordInput = Object.assign(PasswordInputShorthand, {
  Control: InputControl,
  Indicator: InputIndicator,
  Input,
  Label: InputLabel,
  Root: InputRoot,
  VisibilityTrigger: InputVisibilityTrigger,
});

import ClipboardShorthand from "./clipboard.svelte";
import Control from "./clipboard-control.svelte";
import Field from "./clipboard-field.svelte";
import Indicator from "./clipboard-indicator.svelte";
import Input from "./clipboard-input.svelte";
import Label from "./clipboard-label.svelte";
import Root from "./clipboard-root.svelte";
import ValueText from "./clipboard-value-text.svelte";

export const Clipboard = Object.assign(ClipboardShorthand, {
  Control,
  Field,
  Indicator,
  Input,
  Label,
  Root,
  ValueText,
});

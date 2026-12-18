import Input from "./file-input.svelte";
import InputControl from "./file-input-control.svelte";
import InputLabel from "./file-input-label.svelte";
import InputRoot from "./file-input-root.svelte";
export const FileInput = Object.assign(FileInputShorthand, {
  Control: InputControl,
  Label: InputLabel,
  Root: InputRoot,
});

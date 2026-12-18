import FileInputShorthand from "./file-input.svelte";
import Control from "./file-input-control.svelte";
import Label from "./file-input-label.svelte";
import Root from "./file-input-root.svelte";

export const FileInput = Object.assign(FileInputShorthand, {
  Control,
  Label,
  Root,
});

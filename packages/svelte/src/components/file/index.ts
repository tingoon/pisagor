import Actions from "./file-actions.svelte";
import Content from "./file-content.svelte";
import Media from "./file-media.svelte";
import Meta from "./file-meta.svelte";
import Name from "./file-name.svelte";
import Root from "./file-root.svelte";
import Shorthand from "./file-shorthand.svelte";
import Size from "./file-size.svelte";
const fileParts = {
  Actions: FileActions,
  Content: FileContent,
  Media: FileMedia,
  Meta: FileMeta,
  Name: FileName,
  Root: FileRoot,
  Size: FileSize,
};

export const FileItem = Object.assign(FileShorthand, fileParts);

/** @deprecated Use `FileItem`. `File` shadows the global `File` constructor. */
export const File = Object.assign(FileShorthand, fileParts);

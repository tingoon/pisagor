import RichTextEditorShorthand from "./rich-text-editor.svelte";
import Content from "./rich-text-editor-content.svelte";
import Root from "./rich-text-editor-root.svelte";
import Toolbar from "./rich-text-editor-toolbar.svelte";

export { useRichTextEditor } from "./rich-text-editor.context";

export const RichTextEditor = Object.assign(RichTextEditorShorthand, {
  Content,
  Root,
  Toolbar,
});

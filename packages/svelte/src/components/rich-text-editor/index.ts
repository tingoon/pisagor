import TextEditor from "./rich-text-editor.svelte";
import TextEditorContent from "./rich-text-editor-content.svelte";
import TextEditorRoot from "./rich-text-editor-root.svelte";
import TextEditorToolbar from "./rich-text-editor-toolbar.svelte";
export { useRichTextEditor } from "./rich-text-editor.context";

export const RichTextEditor = Object.assign(RichTextEditorShorthand, {
  Content: TextEditorContent,
  Root: TextEditorRoot,
  Toolbar: TextEditorToolbar,
});

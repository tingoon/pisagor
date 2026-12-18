import {
  Content,
  RichTextEditorShorthand,
  Root,
  Toolbar,
} from "./rich-text-editor";

export type {
  RichTextEditorContentProps,
  RichTextEditorRootProps,
  RichTextEditorToolbarProps,
} from "./rich-text-editor";
export { useRichTextEditor } from "./rich-text-editor";

export const RichTextEditor = Object.assign(RichTextEditorShorthand, {
  Content,
  Root,
  Toolbar,
});

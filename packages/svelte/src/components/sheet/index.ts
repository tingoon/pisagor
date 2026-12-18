import DialogBackdrop from "../dialog/dialog-backdrop.svelte";
import DialogCloseTrigger from "../dialog/dialog-close-trigger.svelte";
import DialogDescription from "../dialog/dialog-description.svelte";
import DialogHeader from "../dialog/dialog-header.svelte";
import DialogTitle from "../dialog/dialog-title.svelte";
import DialogTrigger from "../dialog/dialog-trigger.svelte";
import SheetShorthand from "./sheet.svelte";
import Body from "./sheet-body.svelte";
import Content from "./sheet-content.svelte";
import Footer from "./sheet-footer.svelte";
import Positioner from "./sheet-positioner.svelte";
import Root from "./sheet-root.svelte";

export const Sheet = Object.assign(SheetShorthand, {
  Backdrop: DialogBackdrop,
  Body,
  CloseTrigger: DialogCloseTrigger,
  Content,
  Description: DialogDescription,
  Footer,
  Header: DialogHeader,
  Positioner,
  Root,
  Title: DialogTitle,
  Trigger: DialogTrigger,
});

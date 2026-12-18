import DialogShorthand from "./dialog.svelte";
import Backdrop from "./dialog-backdrop.svelte";
import Body from "./dialog-body.svelte";
import CloseTrigger from "./dialog-close-trigger.svelte";
import Content from "./dialog-content.svelte";
import Description from "./dialog-description.svelte";
import Footer from "./dialog-footer.svelte";
import Header from "./dialog-header.svelte";
import Positioner from "./dialog-positioner.svelte";
import Root from "./dialog-root.svelte";
import Title from "./dialog-title.svelte";
import Trigger from "./dialog-trigger.svelte";

export type {
  DialogBackdropProps,
  DialogCloseTriggerProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogPositionerProps,
  DialogTitleProps,
  DialogTriggerProps,
} from "@ark-ui/svelte";

export const Dialog = Object.assign(DialogShorthand, {
  Backdrop,
  Body,
  CloseTrigger,
  Content,
  Description,
  Footer,
  Header,
  Positioner,
  Root,
  Title,
  Trigger,
});

export { useDialog } from "./dialog.context";

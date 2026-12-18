import AlertDialogShorthand from "./alert-dialog.svelte";
import Action from "./alert-dialog-action.svelte";
import Backdrop from "./alert-dialog-backdrop.svelte";
import Body from "./alert-dialog-body.svelte";
import Cancel from "./alert-dialog-cancel.svelte";
import CloseTrigger from "./alert-dialog-close-trigger.svelte";
import Content from "./alert-dialog-content.svelte";
import Description from "./alert-dialog-description.svelte";
import Footer from "./alert-dialog-footer.svelte";
import Header from "./alert-dialog-header.svelte";
import Positioner from "./alert-dialog-positioner.svelte";
import Root from "./alert-dialog-root.svelte";
import Title from "./alert-dialog-title.svelte";
import Trigger from "./alert-dialog-trigger.svelte";

export type {
  DialogBackdropProps as AlertDialogBackdropProps,
  DialogCloseTriggerProps as AlertDialogCloseTriggerProps,
  DialogContentProps as AlertDialogContentProps,
  DialogDescriptionProps as AlertDialogDescriptionProps,
  DialogPositionerProps as AlertDialogPositionerProps,
  DialogTitleProps as AlertDialogTitleProps,
  DialogTriggerProps as AlertDialogTriggerProps,
} from "@ark-ui/svelte";

export const AlertDialog = Object.assign(AlertDialogShorthand, {
  Action,
  Backdrop,
  Body,
  Cancel,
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

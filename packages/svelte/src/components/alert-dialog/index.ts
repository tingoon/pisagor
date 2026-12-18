import Dialog from "./alert-dialog.svelte";
import DialogAction from "./alert-dialog-action.svelte";
import DialogBackdrop from "./alert-dialog-backdrop.svelte";
import DialogBody from "./alert-dialog-body.svelte";
import DialogCancel from "./alert-dialog-cancel.svelte";
import DialogCloseTrigger from "./alert-dialog-close-trigger.svelte";
import DialogContent from "./alert-dialog-content.svelte";
import DialogDescription from "./alert-dialog-description.svelte";
import DialogFooter from "./alert-dialog-footer.svelte";
import DialogHeader from "./alert-dialog-header.svelte";
import DialogPositioner from "./alert-dialog-positioner.svelte";
import DialogRoot from "./alert-dialog-root.svelte";
import DialogTitle from "./alert-dialog-title.svelte";
import DialogTrigger from "./alert-dialog-trigger.svelte";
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
  Action: DialogAction,
  Backdrop: DialogBackdrop,
  Body: DialogBody,
  Cancel: DialogCancel,
  CloseTrigger: DialogCloseTrigger,
  Content: DialogContent,
  Description: DialogDescription,
  Footer: DialogFooter,
  Header: DialogHeader,
  Positioner: DialogPositioner,
  Root: DialogRoot,
  Title: DialogTitle,
  Trigger: DialogCloseTrigger,
});

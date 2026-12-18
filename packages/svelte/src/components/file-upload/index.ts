import { FileUpload as FileUploadPrimitive } from "@ark-ui/svelte";
import Upload from "./file-upload.svelte";
import UploadClearTrigger from "./file-upload-clear-trigger.svelte";
import UploadDropzone from "./file-upload-dropzone.svelte";
import UploadItem from "./file-upload-item.svelte";
import UploadItemDeleteTrigger from "./file-upload-item-delete-trigger.svelte";
import UploadItemGroup from "./file-upload-item-group.svelte";
import UploadItemName from "./file-upload-item-name.svelte";
import UploadItemPreview from "./file-upload-item-preview.svelte";
import UploadItemPreviewImage from "./file-upload-item-preview-image.svelte";
import UploadItemSizeText from "./file-upload-item-size-text.svelte";
import UploadLabel from "./file-upload-label.svelte";
import UploadRoot from "./file-upload-root.svelte";
import UploadTrigger from "./file-upload-trigger.svelte";
export type {
  FileUploadClearTriggerProps,
  FileUploadDropzoneProps,
  FileUploadItemDeleteTriggerProps,
  FileUploadItemGroupProps,
  FileUploadItemNameProps,
  FileUploadItemPreviewImageProps,
  FileUploadItemPreviewProps,
  FileUploadItemSizeTextProps,
  FileUploadLabelProps,
  FileUploadTriggerProps,
} from "@ark-ui/svelte";

export const FileUpload = Object.assign(FileUploadShorthand, {
  Context: FileUploadPrimitive,
});

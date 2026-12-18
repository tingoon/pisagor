import { fileUploadItemRecipe, fileUploadRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const {
  Context,
  Context: FileUploadStylesContext,
  useStyles: useFileUpload,
  withContext: withFileUploadContext,
  withProvider: withFileUploadProvider,
} = createSlotContext({
  name: "FileUpload",
  recipe: fileUploadRecipe,
});

export const {
  Context: FileUploadItemStylesContext,
  useStyles: useFileUploadItem,
  withContext: withFileUploadItemContext,
  withProvider: withFileUploadItemProvider,
} = createSlotContext({
  name: "FileUploadItem",
  recipe: fileUploadItemRecipe,
});

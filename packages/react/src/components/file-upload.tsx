import {
  FileUpload as ArkFileUpload,
  useFileUploadContext,
} from "@ark-ui/react/file-upload";
import { UploadIcon, XIcon } from "@phosphor-icons/react";
import type { FileUploadContract } from "@pisagor/contracts";
import { fileUploadItemRecipe, fileUploadRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode, ReactElement } from "react";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { type MessageKey, useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider, useSlots } = createSlotContext({
  name: "FileUpload",
  recipe: fileUploadRecipe,
});

const { withContext: withItemContext, withProvider: withItemProvider } =
  createSlotContext({
    name: "FileUploadItem",
    recipe: fileUploadItemRecipe,
  });

const RootBase = withProvider(ArkFileUpload.Root, "root");

/** Root; renders the hidden input and passes accepted files to `onValueChange`. */
function Root({
  children,
  onFileChange,
  onValueChange,
  ...rest
}: ComponentProps<typeof RootBase> & {
  /** Called with the accepted files whenever the selection changes. */
  onValueChange?: (value: File[]) => void;
}) {
  return (
    <RootBase
      {...rest}
      onFileChange={(details) => {
        onFileChange?.(details);
        onValueChange?.(details.acceptedFiles);
      }}
    >
      {children}
      <ArkFileUpload.HiddenInput />
    </RootBase>
  );
}

const Label = withContext(ArkFileUpload.Label, "label");

const Dropzone = withContext(ArkFileUpload.Dropzone, "dropzone");

const Trigger = withContext(ArkFileUpload.Trigger, "trigger");

const ClearTriggerBase = withContext(
  ArkFileUpload.ClearTrigger,
  "clearTrigger",
);

/** Clear trigger with a localized default `aria-label`. */
function ClearTrigger(props: ArkFileUpload.ClearTriggerProps) {
  const { m } = useLocale();

  return (
    <ClearTriggerBase aria-label={m("fileUpload.clearFiles")} {...props} />
  );
}

const ItemGroup = withContext(ArkFileUpload.ItemGroup, "itemGroup");

const Item = withItemProvider(ArkFileUpload.Item, {
  slot: "item",
  name: "Item",
});

const ItemPreview = withItemContext(ArkFileUpload.ItemPreview, {
  slot: "itemPreview",
  name: "ItemPreview",
});

const ItemPreviewImage = withItemContext(ArkFileUpload.ItemPreviewImage, {
  slot: "itemPreviewImage",
  name: "ItemPreviewImage",
});

const ItemName = withItemContext(ArkFileUpload.ItemName, {
  slot: "itemName",
  name: "ItemName",
});

const ItemSizeText = withItemContext(ArkFileUpload.ItemSizeText, {
  slot: "itemSizeText",
  name: "ItemSizeText",
});

const ItemDeleteTriggerBase = withItemContext(ArkFileUpload.ItemDeleteTrigger, {
  slot: "itemDeleteTrigger",
  name: "ItemDeleteTrigger",
});

/** Item delete trigger with a localized default `aria-label`. */
function ItemDeleteTrigger(props: ArkFileUpload.ItemDeleteTriggerProps) {
  const { m } = useLocale();

  return (
    <ItemDeleteTriggerBase aria-label={m("fileUpload.removeFile")} {...props} />
  );
}
// #endregion

export type FileUploadItemProps = ArkFileUpload.ItemProps;

// #region Shorthand
function FileList({
  itemClassNames,
}: Pick<FileUploadProps, "classNames" | "itemClassNames">) {
  const { m } = useLocale();
  const { acceptedFiles, rejectedFiles } = useFileUploadContext();
  const itemSlots = fileUploadItemRecipe();

  const renderItem = (file: File, key: string, errors?: string[]) => {
    const isImage = file.type.startsWith("image/");

    return (
      <Item
        className={itemSlots.listItem({ className: itemClassNames?.listItem })}
        file={file}
        key={key}
      >
        <ItemPreview
          className={itemSlots.listPreview({
            className: itemClassNames?.listPreview,
          })}
          type={isImage ? "image/*" : ".*"}
        >
          {isImage ? (
            <ItemPreviewImage className={itemClassNames?.itemPreviewImage} />
          ) : (
            <span
              className={itemSlots.extension({
                className: itemClassNames?.extension,
              })}
            >
              {file.name.split(".").pop()}
            </span>
          )}
        </ItemPreview>
        <div
          className={itemSlots.content({ className: itemClassNames?.content })}
        >
          <ItemName className={itemClassNames?.itemName} />
          <ItemSizeText className={itemClassNames?.itemSizeText} />
          {errors?.map((code) => (
            <div
              className={itemSlots.error({ className: itemClassNames?.error })}
              key={code}
            >
              {m(`fileUpload.error.${code}` as MessageKey) ?? code}
            </div>
          ))}
        </div>
        <ItemDeleteTrigger
          className={itemClassNames?.itemDeleteTrigger}
          render={
            <Button
              className={itemSlots.deleteButton({
                className: itemClassNames?.deleteButton,
              })}
              size="icon-xs"
              variant="ghost"
            >
              <XIcon aria-hidden />
            </Button>
          }
        />
      </Item>
    );
  };

  return (
    <>
      {acceptedFiles.length > 0 ? (
        <ItemGroup>
          {acceptedFiles.map((file, index) =>
            renderItem(file, `${file.name}-${index}`),
          )}
        </ItemGroup>
      ) : null}
      {rejectedFiles.length > 0 ? (
        <ItemGroup type="rejected">
          {rejectedFiles.map(({ errors, file }, index) =>
            renderItem(file, `${file.name}-${index}`, errors),
          )}
        </ItemGroup>
      ) : null}
    </>
  );
}

function DropzoneText({
  className,
  children,
  slot,
}: {
  children: ReactNode;
  className?: string;
  slot: "description" | "dropzoneIcon" | "helper" | "title";
}) {
  const slots = useSlots();

  return <div className={slots[slot]({ className })}>{children}</div>;
}

export interface FileUploadProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "title" | "classNames">,
    FileUploadContract {
  /** Content rendered as a clear-all trigger (via `render`). */
  clearTrigger?: ReactElement;
  /** Secondary text in the dropzone. */
  description?: ReactNode;
  /**
   * Whether to render the dropzone. When `false`, only `trigger` and the file
   * list render.
   *
   * @defaultValue true
   */
  dropzone?: boolean;
  /** Helper text at the bottom of the dropzone. */
  helper?: ReactNode;
  /**
   * Dropzone icon. Pass `null` to hide it.
   *
   * @defaultValue <UploadIcon/>
   */
  icon?: ReactNode;
  /** Visible label rendered above the dropzone. */
  label?: ReactNode;
  /**
   * Whether to render the accepted and rejected file list.
   *
   * @defaultValue true
   */
  showList?: boolean;
  /** Primary text in the dropzone. */
  title?: ReactNode;
  /** Content rendered as the file picker trigger (via `render`). */
  trigger?: ReactElement;
}

function FileUploadShorthand({
  clearTrigger,
  description,
  dropzone = true,
  helper,
  icon = <UploadIcon />,
  itemClassNames,
  label,
  showList = true,
  title,
  trigger,
  ...rest
}: FileUploadProps) {
  const triggerNode = trigger ? <Trigger render={trigger} /> : null;

  return (
    <Root {...rest}>
      {label ? <Label>{label}</Label> : null}
      {clearTrigger ? <ClearTrigger render={clearTrigger} /> : null}
      {dropzone ? (
        <Dropzone>
          {icon ? (
            <DropzoneText slot="dropzoneIcon">{icon}</DropzoneText>
          ) : null}
          {title ? <DropzoneText slot="title">{title}</DropzoneText> : null}
          {description ? (
            <DropzoneText slot="description">{description}</DropzoneText>
          ) : null}
          {triggerNode}
          {helper ? <DropzoneText slot="helper">{helper}</DropzoneText> : null}
        </Dropzone>
      ) : (
        triggerNode
      )}
      {showList ? <FileList itemClassNames={itemClassNames} /> : null}
    </Root>
  );
}
// #endregion

// #region Display Names
Root.displayName = "FileUpload.Root";
ClearTrigger.displayName = "FileUpload.ClearTrigger";
ItemDeleteTrigger.displayName = "FileUpload.ItemDeleteTrigger";
FileUploadShorthand.displayName = "FileUpload";
// #endregion

export const FileUpload = Object.assign(FileUploadShorthand, {
  ClearTrigger,
  Context: ArkFileUpload.Context,
  Dropzone,
  Item,
  ItemDeleteTrigger,
  ItemGroup,
  ItemName,
  ItemPreview,
  ItemPreviewImage,
  ItemSizeText,
  Label,
  Root,
  Trigger,
});

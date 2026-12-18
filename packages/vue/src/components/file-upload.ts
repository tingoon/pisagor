import {
  FileUpload as FileUploadPrimitive,
  type FileUploadFileChangeDetails,
  useFileUploadContext,
} from "@ark-ui/vue";
import { PhUpload, PhX } from "@phosphor-icons/vue";
import type {
  FileUploadContract,
  FileUploadRootContract,
} from "@pisagor/contracts";
import { fileUploadItemRecipe, fileUploadRecipe } from "@pisagor/recipes";
import { type MessageKey } from "@pisagor/utils";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { createSlotContext } from "../utils";
import { contentProp, slotOrProp } from "../internal/shorthand";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "FileUpload",
  recipe: fileUploadRecipe,
});

const { withContext: withItemContext, withProvider: withItemProvider } =
  createSlotContext({
    name: "Item",
    recipe: fileUploadItemRecipe,
  });
// #endregion

// #region Types
type ArkPart = Parameters<typeof h>[0];

export interface FileUploadRootProps extends FileUploadRootContract {
  /** Called with the accepted files whenever the selection changes. */
  onValueChange?: (value: File[]) => void;
}

export type FileUploadItemProps = {};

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
} from "@ark-ui/vue";
const RootBase = withProvider<FileUploadRootContract>(
  FileUploadPrimitive.Root,
  { name: "Root", slot: "root" },
);

/** Root; renders the hidden input and passes accepted files to `onValueChange`. */
const Root = defineComponent({
  inheritAttrs: false,
  name: "FileUpload.Root",
  props: {
    onValueChange: {
      default: undefined,
      type: Function as PropType<FileUploadRootProps["onValueChange"]>,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const onFileChange = attrs.onFileChange as
        ((details: FileUploadFileChangeDetails) => void) | undefined;

      return h(
        RootBase as ArkPart,
        {
          ...attrs,
          onFileChange: (details: FileUploadFileChangeDetails) => {
            onFileChange?.(details);
            props.onValueChange?.(details.acceptedFiles);
          },
        },
        () => [
          slots.default?.(),
          h(FileUploadPrimitive.HiddenInput as ArkPart),
        ],
      );
    };
  },
});

const Label = withContext(FileUploadPrimitive.Label, {
  name: "Label",
});

const Dropzone = withContext(FileUploadPrimitive.Dropzone, {
  name: "Dropzone",
});

const Trigger = withContext(FileUploadPrimitive.Trigger, {
  name: "Trigger",
});

const ClearTriggerBase = withContext(FileUploadPrimitive.ClearTrigger, {
  name: "ClearTrigger",
});

/** Clear trigger with a localized default `aria-label`. */
const ClearTrigger = defineComponent({
  inheritAttrs: false,
  name: "FileUpload.ClearTrigger",
  setup(_, { attrs, slots }) {
    const { m } = useLocale();

    return () =>
      h(
        ClearTriggerBase as ArkPart,
        { "aria-label": m("fileUpload.clearFiles"), ...attrs },
        slots,
      );
  },
});

const Group = withContext(FileUploadPrimitive.ItemGroup, {
  name: "ItemGroup",
});

const Item = withItemProvider(FileUploadPrimitive.Item, {
  name: "Item",
  slot: "item",
});

export const Preview = withItemContext(FileUploadPrimitive.ItemPreview, {
  name: "ItemPreview",
  slot: "itemPreview",
});

export const PreviewImage = withItemContext(
  FileUploadPrimitive.ItemPreviewImage,
  { name: "ItemPreviewImage", slot: "itemPreviewImage" },
);

const Name = withItemContext(FileUploadPrimitive.ItemName, {
  name: "ItemName",
  slot: "itemName",
});

export const SizeText = withItemContext(FileUploadPrimitive.ItemSizeText, {
  name: "ItemSizeText",
  slot: "itemSizeText",
});

const ItemDeleteTriggerBase = withItemContext(
  FileUploadPrimitive.ItemDeleteTrigger,
  { name: "ItemDeleteTrigger", slot: "itemDeleteTrigger" },
);

/** Item delete trigger with a localized default `aria-label`. */
export const DeleteTrigger = defineComponent({
  inheritAttrs: false,
  name: "FileUpload.ItemDeleteTrigger",
  setup(_, { attrs, slots }) {
    const { m } = useLocale();

    return () =>
      h(
        ItemDeleteTriggerBase as ArkPart,
        { "aria-label": m("fileUpload.removeFile"), ...attrs },
        slots,
      );
  },
});
// #endregion

// #region Shorthand
const FileList = defineComponent({
  name: "FileUpload.FileList",
  props: {
    classNames: {
      default: undefined,
      type: Object as PropType<FileUploadProps["classNames"]>,
    },
    itemClassNames: {
      default: undefined,
      type: Object as PropType<FileUploadProps["itemClassNames"]>,
    },
  },
  setup(props) {
    const { m } = useLocale();
    const fileUpload = useFileUploadContext();

    return () => {
      const { acceptedFiles, rejectedFiles } = fileUpload.value;
      const classNames = props.classNames;
      const itemClassNames = props.itemClassNames;
      const itemSlots = fileUploadItemRecipe();

      const renderItem = (
        file: File,
        key: string,
        errors?: readonly string[],
      ) => {
        const isImage = file.type.startsWith("image/");

        return h(
          Item as ArkPart,
          {
            class: itemSlots.listItem({ class: itemClassNames?.listItem }),
            file,
            key,
          },
          () => [
            h(
              Preview as ArkPart,
              {
                class: itemSlots.listPreview({
                  class: itemClassNames?.listPreview,
                }),
                type: isImage ? "image/*" : ".*",
              },
              () =>
                isImage
                  ? h(PreviewImage, {
                      class: itemClassNames?.itemPreviewImage,
                    })
                  : h(
                      "span",
                      {
                        class: itemSlots.extension({
                          class: itemClassNames?.extension,
                        }),
                      },
                      file.name.split(".").pop(),
                    ),
            ),
            h(
              "div",
              { class: itemSlots.content({ class: itemClassNames?.content }) },
              [
                h(Name, { class: itemClassNames?.itemName }),
                h(SizeText, { class: itemClassNames?.itemSizeText }),
                ...(errors ?? []).map((code) =>
                  h(
                    "div",
                    {
                      class: itemSlots.error({ class: itemClassNames?.error }),
                      key: code,
                    },
                    m(`fileUpload.error.${code}` as MessageKey) ?? code,
                  ),
                ),
              ],
            ),
            h(
              DeleteTrigger,
              { asChild: true, class: itemClassNames?.itemDeleteTrigger },
              () =>
                h(
                  Button,
                  {
                    class: itemSlots.deleteButton({
                      class: itemClassNames?.deleteButton,
                    }),
                    size: "icon-xs",
                    variant: "ghost",
                  },
                  () => h(PhX, { "aria-hidden": true }),
                ),
            ),
          ],
        );
      };

      return [
        acceptedFiles.length > 0
          ? h(Group, { class: classNames?.itemGroup }, () =>
              acceptedFiles.map((file, index) =>
                renderItem(file, `${file.name}-${index}`),
              ),
            )
          : null,
        rejectedFiles.length > 0
          ? h(
              Group as ArkPart,
              { class: classNames?.itemGroup, type: "rejected" },
              () =>
                rejectedFiles.map(({ errors, file }, index) =>
                  renderItem(file, `${file.name}-${index}`, errors),
                ),
            )
          : null,
      ];
    };
  },
});

type DropzoneTextSlot = "description" | "dropzoneIcon" | "helper" | "title";

const DropzoneText = defineComponent({
  name: "FileUpload.DropzoneText",
  props: {
    class: { default: undefined, type: String },
    region: { required: true, type: String as PropType<DropzoneTextSlot> },
  },
  setup(props, { slots }) {
    const styles = useStyles();

    return () =>
      h(
        "div",
        { class: styles.slots[props.region]({ class: props.class }) },
        slots.default?.(),
      );
  },
});

export interface FileUploadProps
  extends FileUploadRootProps, FileUploadContract {
  /** Content rendered as a clear-all trigger (via `asChild`); also a slot. */
  clearTrigger?: VNodeChild;
  /** Secondary text in the dropzone; also a slot. */
  description?: VNodeChild;
  /**
   * Whether to render the dropzone. When `false`, only `trigger` and the file
   * list render.
   *
   * @defaultValue true
   */
  dropzone?: boolean;
  /** Helper text at the bottom of the dropzone; also a slot. */
  helper?: VNodeChild;
  /**
   * Dropzone icon; also a slot. Pass `null` to hide it.
   *
   * @defaultValue <PhUpload />
   */
  icon?: VNodeChild;
  /** Visible label rendered above the dropzone; also a slot. */
  label?: VNodeChild;
  /**
   * Whether to render the accepted and rejected file list.
   *
   * @defaultValue true
   */
  showList?: boolean;
  /** Primary text in the dropzone; also a slot. */
  title?: VNodeChild;
  /** Content rendered as the file picker trigger (via `asChild`); also a slot. */
  trigger?: VNodeChild;
}

export const FileUploadShorthand = defineComponent({
  inheritAttrs: false,
  name: "FileUpload",
  props: {
    classNames: {
      default: undefined,
      type: Object as PropType<FileUploadProps["classNames"]>,
    },
    clearTrigger: contentProp,
    description: contentProp,
    dropzone: { default: true, type: Boolean },
    helper: contentProp,
    icon: contentProp,
    itemClassNames: {
      default: undefined,
      type: Object as PropType<FileUploadProps["itemClassNames"]>,
    },
    label: contentProp,
    showList: { default: true, type: Boolean },
    title: contentProp,
    trigger: contentProp,
  },
  setup(props, { attrs, slots }) {
    return () => {
      const classNames = props.classNames;
      const label = slotOrProp(slots.label, props.label);
      const clearTrigger = slotOrProp(slots.clearTrigger, props.clearTrigger);
      const title = slotOrProp(slots.title, props.title);
      const description = slotOrProp(slots.description, props.description);
      const helper = slotOrProp(slots.helper, props.helper);
      const trigger = slotOrProp(slots.trigger, props.trigger);
      const icon =
        props.icon === null && !slots.icon
          ? undefined
          : (slotOrProp(slots.icon, props.icon) ?? (() => h(PhUpload)));

      const triggerNode = trigger
        ? h(Trigger, { asChild: true, class: classNames?.trigger }, trigger)
        : null;

      return h(Root as ArkPart, attrs, () => [
        label ? h(Label, { class: classNames?.label }, label) : null,
        clearTrigger
          ? h(
              ClearTrigger,
              { asChild: true, class: classNames?.clearTrigger },
              clearTrigger,
            )
          : null,
        props.dropzone
          ? h(Dropzone, { class: classNames?.dropzone }, () => [
              icon
                ? h(
                    DropzoneText,
                    { class: classNames?.dropzoneIcon, region: "dropzoneIcon" },
                    icon,
                  )
                : null,
              title
                ? h(
                    DropzoneText,
                    { class: classNames?.title, region: "title" },
                    title,
                  )
                : null,
              description
                ? h(
                    DropzoneText,
                    { class: classNames?.description, region: "description" },
                    description,
                  )
                : null,
              triggerNode,
              helper
                ? h(
                    DropzoneText,
                    { class: classNames?.helper, region: "helper" },
                    helper,
                  )
                : null,
            ])
          : triggerNode,
        props.showList
          ? h(FileList, {
              classNames,
              itemClassNames: props.itemClassNames,
            })
          : null,
      ]);
    };
  },
});
// #endregion

export const FileUpload = Object.assign(FileUploadShorthand, {
  ClearTrigger,
  Context: FileUploadPrimitive.Context,
  Dropzone,
  Item,
  ItemDeleteTrigger: DeleteTrigger,
  ItemGroup: Group,
  ItemName: Name,
  ItemPreview: Preview,
  ItemPreviewImage: PreviewImage,
  ItemSizeText: SizeText,
  Label,
  Root,
  Trigger,
});

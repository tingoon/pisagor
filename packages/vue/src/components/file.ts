import { PhFile } from "@phosphor-icons/vue";
import type { FileContract, FileRootContract } from "@pisagor/contracts";
import { type FileVariantProps, fileRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../internal";
import { Format } from "./format";

// #region Slot recipe context
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "File",
  recipe: fileRecipe,
});
// #endregion

export type FileMediaVariant = NonNullable<FileVariantProps["variant"]>;

// #region Parts
const Root = withProvider<FileRootContract>("div", { name: "Root" });

const Media = defineComponent({
  inheritAttrs: false,
  name: "Media",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    variant: {
      default: "icon",
      type: String as PropType<FileVariantProps["variant"]>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useStyles();

    return () => {
      const variantSlots = styles.slots;

      return h(
        "div",
        {
          ...attrs,
          class: variantSlots.media({
            class: props.class,
            variant: props.variant,
          }),
          "data-part": "media",
          "data-scope": "file",
          "data-variant": props.variant,
        },
        () => slots.default?.() ?? h(PhFile),
      );
    };
  },
});

const Content = withContext("div", { name: "Content" });

const Name = withContext("div", { name: "Name" });

const Meta = withContext("div", { name: "Meta" });

const Size = defineComponent({
  inheritAttrs: false,
  name: "Size",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    value: { required: true, type: Number },
  },
  setup(props, { attrs }) {
    const styles = useStyles();

    return () => {
      const variantSlots = styles.slots;

      return h(
        "div",
        {
          ...attrs,
          class: variantSlots.size({ class: props.class }),
          "data-part": "size",
          "data-scope": "file",
        },
        () => h(Format.Byte, { value: props.value }),
      );
    };
  },
});

const Actions = withContext("div", { name: "Actions" });

export interface FileProps extends FileRootContract, FileContract {
  class?: unknown;
  actions?: VNodeChild;
  media?: VNodeChild;
  meta?: VNodeChild;
  name: VNodeChild;
  size?: number;
}

export const FileShorthand = defineComponent({
  inheritAttrs: false,
  name: "FileShorthand",
  props: {
    actions: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    media: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    meta: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    name: {
      required: true,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    size: { default: undefined, type: Number },
  },
  setup(props, { attrs }) {
    return () =>
      h(Root, { ...attrs, class: props.class }, () => [
        h(Media, null, () => props.media),

        h(Content, null, () => [
          h(Name, null, () => props.name),

          props.meta !== undefined ? h(Meta, null, () => props.meta) : null,

          props.size !== undefined ? h(Size, { value: props.size }) : null,
        ]),

        props.actions !== undefined
          ? h(Actions, null, () => props.actions)
          : null,
      ]);
  },
});
// #endregion

const fileParts = {
  Actions,
  Content,
  Media,
  Meta,
  Name,
  Root,
  Size,
};

export const FileItem = Object.assign(FileShorthand, fileParts);

/** @deprecated Use `Item`. `File` shadows the global `File` constructor. */
export const File = Object.assign(FileShorthand, fileParts);

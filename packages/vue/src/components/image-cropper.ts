import {
  type ImageCropperHandleProps,
  ImageCropper as ImageCropperPrimitive,
} from "@ark-ui/vue";
import type { ImageCropperContract } from "@pisagor/contracts";
import { imageCropperRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { defineComponent, h, type PropType } from "vue";
import { type ClassValue, createSlotContext } from "../internal";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "ImageCropper",
  recipe: imageCropperRecipe,
});
// #endregion

// #region Types
type ArkPart = Parameters<typeof h>[0];

type ImageCropperAxis = "horizontal" | "vertical" | "both" | "none";

export type ImageCropperRootProps = {};

export type {
  ImageCropperGridProps,
  ImageCropperHandleProps,
  ImageCropperImageProps,
  ImageCropperSelectionProps,
  ImageCropperViewportProps,
} from "@ark-ui/vue";

const handlePositions = ["n", "e", "s", "w", "ne", "se", "sw", "nw"] as const;
const Root = withProvider(ImageCropperPrimitive.Root, {
  name: "Root",
  slot: "root",
});

const Viewport = withContext(ImageCropperPrimitive.Viewport, {
  name: "Viewport",
});

const Image = withContext(ImageCropperPrimitive.Image, {
  name: "Image",
});

const Selection = withContext(ImageCropperPrimitive.Selection, {
  name: "Selection",
});

/** Resize handle with its visual grip (override via the default slot). */
const Handle = defineComponent({
  inheritAttrs: false,
  name: "ImageCropper.Handle",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    position: {
      required: true,
      type: String as PropType<ImageCropperHandleProps["position"]>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useStyles();

    return () =>
      h(
        ImageCropperPrimitive.Handle as ArkPart,
        {
          ...attrs,
          class: styles.slots.handle({ class: cn(props.class) }),
          position: props.position,
        },
        () =>
          slots.default?.() ??
          h("span", { "aria-hidden": true, class: styles.slots.handleGrip() }),
      );
  },
});

const Grid = withContext(ImageCropperPrimitive.Grid, {
  name: "Grid",
});
// #endregion

// #region Shorthand
export interface ImageCropperProps
  extends ImageCropperRootProps, ImageCropperContract {
  /** Image alt text. */
  alt?: string;
  /**
   * Which grid lines to show inside the selection.
   *
   * @defaultValue "both"
   */
  axis?: ImageCropperAxis;
  /** Image URL. */
  src: string;
}

export const ImageCropperShorthand = defineComponent({
  inheritAttrs: false,
  name: "ImageCropper",
  props: {
    alt: { default: undefined, type: String },
    axis: {
      default: "both",
      type: String as PropType<ImageCropperAxis>,
    },
    classNames: {
      default: undefined,
      type: Object as PropType<ImageCropperProps["classNames"]>,
    },
    src: { required: true, type: String },
  },
  setup(props, { attrs }) {
    return () => {
      const classNames = props.classNames;
      const axis = props.axis;

      return h(Root as ArkPart, attrs, () =>
        h(Viewport, { class: classNames?.viewport }, () => [
          h(Image, {
            alt: props.alt,
            class: classNames?.image,
            src: props.src,
          }),
          h(Selection, { class: classNames?.selection }, () => [
            axis === "horizontal" || axis === "both"
              ? h(Grid, {
                  axis: "horizontal",
                  class: classNames?.grid,
                })
              : null,
            axis === "vertical" || axis === "both"
              ? h(Grid, {
                  axis: "vertical",
                  class: classNames?.grid,
                })
              : null,
            ...handlePositions.map((position) =>
              h(Handle, {
                class: classNames?.handle,
                key: position,
                position,
              }),
            ),
          ]),
        ]),
      );
    };
  },
});
// #endregion

export const ImageCropper = Object.assign(ImageCropperShorthand, {
  Grid,
  Handle,
  Image,
  Root,
  Selection,
  Viewport,
});

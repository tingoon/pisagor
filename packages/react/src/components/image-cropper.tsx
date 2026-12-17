import { ImageCropper as ArkImageCropper } from "@ark-ui/react/image-cropper";
import type {
  ImageCropperHandleProps,
  ImageCropperRootProps as ImageCropperRootPrimitiveProps,
} from "@ark-ui/react/image-cropper";
import type {
  ImageCropperContract,
  ImageCropperRootContract,
} from "@pisagor/contracts";
import { imageCropperRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../internal";

// #region Context
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "ImageCropper",
  recipe: imageCropperRecipe,
});
// #endregion

// #region Types
export type ImageCropperRootProps = ImageCropperRootPrimitiveProps &
  ImageCropperRootContract;

const handlePositions = ["n", "e", "s", "w", "ne", "se", "sw", "nw"] as const;

export interface ImageCropperProps
  extends Omit<ImageCropperRootProps, "children">, ImageCropperContract {
  /** Image URL. */
  src: string;
  /** Image alt text. */
  alt?: string;
  /**
   * Which grid lines to show inside the selection.
   *
   * @defaultValue "both"
   */
  axis?: "horizontal" | "vertical" | "both" | "none";
}
// #endregion

// #region Anatomy
const Root = withProvider(ArkImageCropper.Root, "root");

const Viewport = withContext(ArkImageCropper.Viewport, "viewport");

const Image = withContext(ArkImageCropper.Image, "image");

const Selection = withContext(ArkImageCropper.Selection, "selection");

/** Resize handle with its visual grip. */
function Handle({ children, className, ...rest }: ImageCropperHandleProps) {
  const slots = useSlots();

  return (
    <ArkImageCropper.Handle {...rest} className={slots.handle({ className })}>
      {children ?? <span aria-hidden className={slots.handleGrip()} />}
    </ArkImageCropper.Handle>
  );
}

const Grid = withContext(ArkImageCropper.Grid, "grid");
// #endregion

// #region Shorthand
export function ImageCropperShorthand({
  alt,
  axis = "both",
  classNames,
  src,
  ...rest
}: ImageCropperProps) {
  return (
    <Root {...rest}>
      <Viewport className={classNames?.viewport}>
        <Image alt={alt} className={classNames?.image} src={src} />

        <Selection className={classNames?.selection}>
          {(axis === "horizontal" || axis === "both") && (
            <Grid axis="horizontal" className={classNames?.grid} />
          )}
          {(axis === "vertical" || axis === "both") && (
            <Grid axis="vertical" className={classNames?.grid} />
          )}

          {handlePositions.map((placement) => (
            <Handle
              className={classNames?.handle}
              key={placement}
              placement={placement}
            />
          ))}
        </Selection>
      </Viewport>
    </Root>
  );
}
// #endregion

export type {
  ImageCropperGridProps,
  ImageCropperHandleProps,
  ImageCropperImageProps,
  ImageCropperSelectionProps,
  ImageCropperViewportProps,
} from "@ark-ui/react/image-cropper";

export const ImageCropper = Object.assign(ImageCropperShorthand, {
  Grid,
  Handle,
  Image,
  Root,
  Selection,
  Viewport,
});

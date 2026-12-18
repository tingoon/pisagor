import { ImageCropper as ArkImageCropper } from "@ark-ui/react/image-cropper";
import { imageCropperRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "ImageCropper",
  recipe: imageCropperRecipe,
});

const Root = withProvider(ArkImageCropper.Root, "root");

const Viewport = withContext(ArkImageCropper.Viewport, "viewport");

const Image = withContext(ArkImageCropper.Image, "image");

const Selection = withContext(ArkImageCropper.Selection, "selection");

/** Resize handle with its visual grip. */
function Handle({ children, className, ...rest }: ArkImageCropper.HandleProps) {
  const slots = useSlots();

  return (
    <ArkImageCropper.Handle {...rest} className={slots.handle({ className })}>
      {children ?? <span aria-hidden className={slots.handleGrip()} />}
    </ArkImageCropper.Handle>
  );
}

const Grid = withContext(ArkImageCropper.Grid, "grid");
// #endregion

const handlePositions = ["n", "e", "s", "w", "ne", "se", "sw", "nw"] as const;

// #region Shorthand
export interface ImageCropperProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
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

function ImageCropperShorthand({
  alt,
  axis = "both",
  src,
  ...rest
}: ImageCropperProps) {
  return (
    <Root {...rest}>
      <Viewport>
        <Image alt={alt} src={src} />

        <Selection>
          {(axis === "horizontal" || axis === "both") && (
            <Grid axis="horizontal" />
          )}
          {(axis === "vertical" || axis === "both") && <Grid axis="vertical" />}

          {handlePositions.map((placement) => (
            <Handle key={placement} placement={placement} />
          ))}
        </Selection>
      </Viewport>
    </Root>
  );
}
// #endregion

export const ImageCropper = Object.assign(ImageCropperShorthand, {
  Grid,
  Handle,
  Image,
  Root,
  Selection,
  Viewport,
});

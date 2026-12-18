import { QrCode as ArkQrCode } from "@ark-ui/react/qr-code";
import { qrCodeRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "QrCode",
  recipe: qrCodeRecipe,
});

const Root = withProvider(ArkQrCode.Root, "root");

const Frame = withContext(ArkQrCode.Frame, "frame");

const Pattern = withContext(ArkQrCode.Pattern, "pattern");

const Overlay = withContext(ArkQrCode.Overlay, "overlay");

const DownloadTrigger = withContext(
  ArkQrCode.DownloadTrigger,
  "downloadTrigger",
);
// #endregion

// #region Shorthand
export interface QrCodeProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  /** Content centered over the code (e.g. a logo). */
  overlay?: ReactNode;
}

function QrCodeShorthand({ overlay, ...rest }: QrCodeProps) {
  return (
    <Root {...rest}>
      <Frame>
        <Pattern />
      </Frame>

      {overlay !== undefined && <Overlay>{overlay}</Overlay>}
    </Root>
  );
}
// #endregion

export const QrCode = Object.assign(QrCodeShorthand, {
  DownloadTrigger,
  Frame,
  Overlay,
  Pattern,
  Root,
});

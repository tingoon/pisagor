import { QrCode as ArkQrCode } from "@ark-ui/react/qr-code";
import type { QrCodeRootProps as QrCodeRootPrimitiveProps } from "@ark-ui/react/qr-code";
import type { QrCodeContract, QrCodeRootContract } from "@pisagor/contracts";
import { qrCodeRecipe } from "@pisagor/recipes";
import type { ReactNode } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "QrCode",
  recipe: qrCodeRecipe,
});
// #endregion

// #region Types
export type QrCodeRootProps = QrCodeRootPrimitiveProps & QrCodeRootContract;

export interface QrCodeProps
  extends Omit<QrCodeRootProps, "children">, QrCodeContract {
  /** Content centered over the code (e.g. a logo). */
  overlay?: ReactNode;
}
// #endregion

// #region Anatomy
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
export function QrCodeShorthand({ classNames, overlay, ...rest }: QrCodeProps) {
  return (
    <Root {...rest}>
      <Frame className={classNames?.frame}>
        <Pattern className={classNames?.pattern} />
      </Frame>

      {overlay !== undefined && (
        <Overlay className={classNames?.overlay}>{overlay}</Overlay>
      )}
    </Root>
  );
}
// #endregion

export type {
  QrCodeDownloadTriggerProps,
  QrCodeFrameProps,
  QrCodeOverlayProps,
  QrCodePatternProps,
} from "@ark-ui/react/qr-code";

export const QrCode = Object.assign(QrCodeShorthand, {
  DownloadTrigger,
  Frame,
  Overlay,
  Pattern,
  Root,
});

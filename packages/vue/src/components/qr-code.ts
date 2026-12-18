import { QrCode as QrCodePrimitive } from "@ark-ui/vue";
import type { QrCodeContract, QrCodeRootContract } from "@pisagor/contracts";
import { qrCodeRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType } from "vue";
import { createSlotContext } from "../utils";
import { contentProp, slotOrProp } from "../internal/shorthand";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "QrCode",
  recipe: qrCodeRecipe,
});
// #endregion

// #region Types
export type QrCodeRootProps = QrCodeRootContract;

export type {
  QrCodeDownloadTriggerProps,
  QrCodeFrameProps,
  QrCodeOverlayProps,
  QrCodePatternProps,
} from "@ark-ui/vue";
// #endregion

type ArkPart = Parameters<typeof h>[0];

// #region Parts
const Root = withProvider<QrCodeRootContract>(QrCodePrimitive.Root, {
  name: "Root",
  slot: "root",
});

const Frame = withContext(QrCodePrimitive.Frame, {
  name: "Frame",
});

export const Pattern = withContext(QrCodePrimitive.Pattern, {
  name: "Pattern",
});

const Overlay = withContext(QrCodePrimitive.Overlay, {
  name: "Overlay",
});

const DownloadTrigger = withContext(QrCodePrimitive.DownloadTrigger, {
  name: "DownloadTrigger",
});
// #endregion

// #region Shorthand
export interface QrCodeProps extends QrCodeRootProps, QrCodeContract {
  /** Content centered over the code (logo, icon); also the `overlay` slot. */
  overlay?: unknown;
}

export const QrCodeShorthand = defineComponent({
  inheritAttrs: false,
  name: "QrCode",
  props: {
    classNames: {
      default: undefined,
      type: Object as PropType<QrCodeProps["classNames"]>,
    },
    overlay: contentProp,
  },
  setup(props, { attrs, slots }) {
    return () => {
      const classNames = props.classNames;
      const overlay = slotOrProp(slots.overlay, props.overlay as never);

      return h(Root as ArkPart, { ...attrs }, () => [
        h(Frame, { class: classNames?.frame }, () =>
          h(Pattern, { class: classNames?.pattern }),
        ),
        overlay ? h(Overlay, { class: classNames?.overlay }, overlay) : null,
      ]);
    };
  },
});
// #endregion

export const QrCode = Object.assign(QrCodeShorthand, {
  DownloadTrigger,
  Frame,
  Overlay,
  Pattern,
  Root,
});

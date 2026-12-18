import {
  FormatByte as FormatBytePrimitive,
  FormatNumber as FormatNumberPrimitive,
  FormatRelativeTime as FormatRelativeTimePrimitive,
} from "@ark-ui/vue";
import { defineComponent, h } from "vue";

type ArkPart = Parameters<typeof h>[0];

// #region Parts
export const Byte = defineComponent({
  inheritAttrs: false,
  name: "Byte",
  setup(_props, { attrs }) {
    return () =>
      h(FormatBytePrimitive as ArkPart, {
        ...attrs,
      });
  },
});

export const Number = defineComponent({
  inheritAttrs: false,
  name: "Number",
  setup(_props, { attrs }) {
    return () =>
      h(FormatNumberPrimitive as ArkPart, {
        ...attrs,
      });
  },
});

export const RelativeTime = defineComponent({
  inheritAttrs: false,
  name: "RelativeTime",
  setup(_props, { attrs }) {
    return () =>
      h(FormatRelativeTimePrimitive as ArkPart, {
        ...attrs,
      });
  },
});
// #endregion

export const Format = {
  Byte,
  Number,
  RelativeTime,
};

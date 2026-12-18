import Byte from "./format-byte.svelte";
import Number from "./format-number.svelte";
import RelativeTime from "./format-relative-time.svelte";
export type {
  FormatByteProps,
  FormatNumberProps,
  FormatRelativeTimeProps,
} from "@ark-ui/svelte";

export const Format = {
  Byte: FormatByte,
  Number: FormatNumber,
  RelativeTime: FormatRelativeTime,
};

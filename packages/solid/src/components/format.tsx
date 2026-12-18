import { Format as FormatPrimitive } from "@ark-ui/solid";
import type {
  FormatByteProps,
  FormatNumberProps,
  FormatRelativeTimeProps,
} from "@ark-ui/solid";
import type { JSX } from "solid-js";

export function Byte(props: FormatByteProps): JSX.Element {
  return <FormatPrimitive.Byte {...props} />;
}

export function Number(props: FormatNumberProps): JSX.Element {
  return <FormatPrimitive.Number {...props} />;
}

export function RelativeTime(props: FormatRelativeTimeProps): JSX.Element {
  return <FormatPrimitive.RelativeTime {...props} />;
}

export type {
  FormatByteProps,
  FormatNumberProps,
  FormatRelativeTimeProps,
} from "@ark-ui/solid";

export const Format = {
  Byte,
  Number,
  RelativeTime,
};

import { Format as ArkFormat } from "@ark-ui/react/format";
import type {
  FormatByteProps,
  FormatNumberProps,
  FormatRelativeTimeProps,
} from "@ark-ui/react/format";

// #region Anatomy
export function FormatByte({ ...rest }: FormatByteProps) {
  return <ArkFormat.Byte {...rest} />;
}

export function FormatNumber({ ...rest }: FormatNumberProps) {
  return <ArkFormat.Number {...rest} />;
}

export function FormatRelativeTime({ ...rest }: FormatRelativeTimeProps) {
  return <ArkFormat.RelativeTime {...rest} />;
}
// #endregion

// #region Display Names
FormatByte.displayName = "Format.Byte";
FormatNumber.displayName = "Format.Number";
FormatRelativeTime.displayName = "Format.RelativeTime";

// #endregion

export type {
  FormatByteProps,
  FormatNumberProps,
  FormatRelativeTimeProps,
} from "@ark-ui/react/format";

export const Format = {
  Byte: FormatByte,
  Number: FormatNumber,
  RelativeTime: FormatRelativeTime,
};

import { Format as ArkFormat } from "@ark-ui/react/format";
// #region Anatomy
export function Byte({ ...rest }: ArkFormat.ByteProps) {
  return <ArkFormat.Byte {...rest} />;
}

export function Number({ ...rest }: ArkFormat.NumberProps) {
  return <ArkFormat.Number {...rest} />;
}

export function RelativeTime({ ...rest }: ArkFormat.RelativeTimeProps) {
  return <ArkFormat.RelativeTime {...rest} />;
}
// #endregion

// #region Display Names
Byte.displayName = "Format.Byte";
Number.displayName = "Format.Number";
RelativeTime.displayName = "Format.RelativeTime";

// #endregion

export const Format = {
  Byte,
  Number,
  RelativeTime,
};

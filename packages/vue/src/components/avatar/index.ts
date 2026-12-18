import { Count, Root, AvatarGroupShorthand } from "./avatar-group";

export type { AvatarProps, AvatarShape, AvatarSize } from "./avatar";
export { Avatar } from "./avatar";
export type { AvatarGroupProps, AvatarGroupUser } from "./avatar-group";
export { Count, Root, AvatarGroupShorthand } from "./avatar-group";

export const AvatarGroup = Object.assign(AvatarGroupShorthand, {
  Count,
  Root,
});

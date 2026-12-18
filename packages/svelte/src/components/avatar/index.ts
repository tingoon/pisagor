import AvatarShorthand from "./avatar.svelte";
import Fallback from "./avatar-fallback.svelte";
import Group from "./avatar-group.svelte";
import GroupCount from "./avatar-group-count.svelte";
import GroupRoot from "./avatar-group-root.svelte";
import Image from "./avatar-image.svelte";
import Root from "./avatar-root.svelte";
export type { AvatarFallbackProps, AvatarImageProps } from "@ark-ui/svelte";

export const AvatarGroup = Object.assign(Root, {
  Count: GroupCount,
  Root,
});

export const Avatar = Object.assign(AvatarShorthand, {
  Fallback: AvatarFallback,
  Image: AvatarImage,
  Root: AvatarRoot,
});

import { Avatar as ArkAvatar } from "@ark-ui/react/avatar";
import type {
  AvatarFallbackProps,
  AvatarImageProps,
} from "@ark-ui/react/avatar";
import type { AvatarContract } from "@pisagor/contracts";
import { avatarRecipe } from "@pisagor/recipes";
import { getInitials } from "@pisagor/utils";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Avatar",
  recipe: avatarRecipe,
});
// #endregion

// #region Anatomy
const AvatarRoot = withProvider(ArkAvatar.Root, "root");

const AvatarImage = withContext(ArkAvatar.Image, "image");

const AvatarFallback = withContext(ArkAvatar.Fallback, "fallback");
// #endregion

// #region Types
export type AvatarRootProps = ComponentProps<typeof AvatarRoot>;

export interface AvatarProps
  extends Omit<AvatarRootProps, "children">, AvatarContract {
  /** Alt text for the avatar image */
  alt?: string;
  fallback?: ReactNode;
  /** Renders the avatar image with the provided src */
  src?: string;
  /** Extra props forwarded to the avatar fallback element */
  fallbackProps?: Omit<AvatarFallbackProps, "children" | "className">;
  /** Extra props forwarded to the avatar image element */
  imageProps?: Omit<AvatarImageProps, "alt" | "className" | "src">;
}
// #endregion

// #region Closed
function AvatarShorthand({
  shape,
  size,
  alt,
  fallback: fallbackProp,
  fallbackProps,
  imageProps,
  name,
  src,
  classNames,
  ...rest
}: AvatarProps) {
  const fallback =
    fallbackProp === undefined && name ? getInitials(name) : fallbackProp;

  return (
    <AvatarRoot {...rest} shape={shape} size={size}>
      {src && (
        <AvatarImage
          {...imageProps}
          alt={alt ?? name}
          className={classNames?.image}
          src={src}
        />
      )}

      {fallback !== undefined && (
        <AvatarFallback {...fallbackProps} className={classNames?.fallback}>
          {fallback}
        </AvatarFallback>
      )}
    </AvatarRoot>
  );
}
// #endregion

export const Avatar = Object.assign(AvatarShorthand, {
  Fallback: AvatarFallback,
  Image: AvatarImage,
  Root: AvatarRoot,
});

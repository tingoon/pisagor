import { Avatar as ArkAvatar } from "@ark-ui/react/avatar";
import type { AvatarContract } from "@pisagor/contracts";
import { avatarRecipe } from "@pisagor/recipes";
import { getInitials } from "@pisagor/utils";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Avatar",
  recipe: avatarRecipe,
});

const Root = withProvider(ArkAvatar.Root, "root");

const Image = withContext(ArkAvatar.Image, "image");

const Fallback = withContext(ArkAvatar.Fallback, "fallback");
// #endregion

// #region Closed
export interface AvatarProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "classNames">,
    AvatarContract {
  /** Alt text for the avatar image */
  alt?: string;
  fallback?: ReactNode;
  /** Renders the avatar image with the provided src */
  src?: string;
  /** Extra props forwarded to the avatar fallback element */
  fallbackProps?: Omit<ArkAvatar.FallbackProps, "children" | "className">;
  /** Extra props forwarded to the avatar image element */
  imageProps?: Omit<ArkAvatar.ImageProps, "alt" | "className" | "src">;
}

function AvatarShorthand({
  shape,
  size,
  alt,
  fallback: fallbackProp,
  fallbackProps,
  imageProps,
  name,
  src,
  ...rest
}: AvatarProps) {
  const fallback =
    fallbackProp === undefined && name ? getInitials(name) : fallbackProp;

  return (
    <Root {...rest} shape={shape} size={size}>
      {src && <Image {...imageProps} alt={alt ?? name} src={src} />}

      {fallback !== undefined && (
        <Fallback {...fallbackProps}>{fallback}</Fallback>
      )}
    </Root>
  );
}
// #endregion

export const Avatar = Object.assign(AvatarShorthand, {
  Fallback,
  Image,
  Root,
});

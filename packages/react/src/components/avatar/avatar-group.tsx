import { avatarGroupRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../../utils";
import { Avatar } from "./avatar";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "AvatarGroup",
  recipe: avatarGroupRecipe,
});

const Root = withProvider("div", "root");

const Count = withContext("div", "count");
// #endregion

// #region Shorthand
export interface AvatarGroupProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  /** Maximum number of avatars to show; excess shown as "+N". */
  max?: number;
  /** User list rendered as avatars. */
  users: Array<{
    /** Stable key; recommended when names or images can repeat. */
    id?: string;
    src?: string;
    fallback?: string;
    name?: string;
  }>;
}

function AvatarGroupShorthand({ max, users, ...rest }: AvatarGroupProps) {
  const visibleUsers = max !== undefined ? users.slice(0, max) : users;
  const remainingCount =
    max !== undefined && users.length > max ? users.length - max : 0;

  return (
    <Root {...rest}>
      {visibleUsers.map((user) => (
        <Avatar
          alt={user.name ?? ""}
          fallback={user.fallback}
          key={user.id ?? user.src ?? user.fallback ?? user.name}
          src={user.src}
        />
      ))}
      {remainingCount > 0 ? <Count>+{remainingCount}</Count> : null}
    </Root>
  );
}
// #endregion

export const AvatarGroup = Object.assign(AvatarGroupShorthand, {
  Count,
  Root,
});

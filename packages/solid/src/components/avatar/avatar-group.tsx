import { ark, type HTMLArkProps } from "@ark-ui/solid";
import { avatarGroupRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { For, Show, splitProps } from "solid-js";
import { createSlotContext } from "../../internal";
import { Avatar } from "./avatar";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "AvatarGroup",
  recipe: avatarGroupRecipe,
});
// #endregion

export type AvatarGroupRootProps = ComponentProps<"div">;

export type AvatarGroupCountProps = HTMLArkProps<"div">;

export const Root: Component<AvatarGroupRootProps> = withProvider<
  ComponentProps<"div">
>("div", { name: "Root" });

export const Count: Component<AvatarGroupCountProps> = withContext<
  ComponentProps<typeof ark.div>
>(ark.div, { name: "Count" });

export interface AvatarGroupProps extends Omit<
  AvatarGroupRootProps,
  "children"
> {
  max?: number;
  users: Array<{
    /** Stable key; recommended when names or images can repeat. */
    id?: string;
    src?: string;
    fallback?: string;
    name?: string;
  }>;
}

export function AvatarGroupShorthand(props: AvatarGroupProps): JSX.Element {
  const [local, rest] = splitProps(props, ["max", "users"]);
  const visibleUsers = () =>
    local.max !== undefined ? local.users.slice(0, local.max) : local.users;
  const remainingCount = () =>
    local.max !== undefined && local.users.length > local.max
      ? local.users.length - local.max
      : 0;

  return (
    <Root {...rest}>
      <For each={visibleUsers()}>
        {(user) => (
          <Avatar
            alt={user.name ?? ""}
            fallback={user.fallback}
            src={user.src}
          />
        )}
      </For>
      <Show when={remainingCount() > 0}>
        <Count>+{remainingCount()}</Count>
      </Show>
    </Root>
  );
}

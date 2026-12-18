import { ark } from "@ark-ui/vue";
import { avatarGroupRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType } from "vue";
import { type ClassValue, createSlotContext } from "../../internal";
import { Avatar } from "./avatar";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "AvatarGroup",
  recipe: avatarGroupRecipe,
});
export const Root = withProvider("div", {
  name: "Root",
});

export const Count = withContext(ark.div, {
  name: "Count",
});
// #endregion

// #region Types
export interface AvatarGroupUser {
  fallback?: string;
  /** Stable key; recommended when names or images can repeat. */
  id?: string;
  name?: string;
  src?: string;
}
// #endregion

// #region Shorthand
export interface AvatarGroupProps {
  class?: unknown;
  /** Maximum number of avatars to show; excess shown as "+N". */
  max?: number;
  /** User list rendered as avatars. */
  users: AvatarGroupUser[];
}

export const AvatarGroupShorthand = defineComponent({
  inheritAttrs: false,
  name: "AvatarGroup",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    max: { default: undefined, type: Number },
    users: { default: () => [], type: Array as PropType<AvatarGroupUser[]> },
  },
  setup(props, { attrs }) {
    return () => {
      const visibleUsers =
        props.max !== undefined ? props.users.slice(0, props.max) : props.users;
      const remainingCount =
        props.max !== undefined && props.users.length > props.max
          ? props.users.length - props.max
          : 0;

      return h(Root, { ...attrs, class: props.class }, () => [
        visibleUsers.map((user) =>
          h(Avatar, {
            alt: user.name ?? "",
            fallback: user.fallback,
            key: user.id ?? user.src ?? user.fallback ?? user.name,
            src: user.src,
          }),
        ),
        remainingCount > 0 ? h(Count, () => `+${remainingCount}`) : null,
      ]);
    };
  },
});
// #endregion

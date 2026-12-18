import { ark } from "@ark-ui/vue";
import type { AnnouncementContract } from "@pisagor/contracts";
import { announcementRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Announcement",
  recipe: announcementRecipe,
});
const Root = withProvider(ark.div, {
  defaultProps: {
    role: "status",
  },
  name: "Root",
});

const Title = withContext("span", { name: "Title" });
// #endregion

// #region Shorthand
export interface AnnouncementProps extends AnnouncementContract {
  badge?: VNodeChild;
  title?: VNodeChild;
  class?: unknown;
  /** Extra props forwarded to the announcement title element */
  titleProps?: Record<string, unknown>;
}

export const AnnouncementShorthand = defineComponent({
  inheritAttrs: false,
  name: "Announcement",
  props: {
    badge: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    title: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    titleProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
  },
  setup(props, { attrs }) {
    return () => {
      const nodes: VNodeChild[] = [];
      if (props.badge !== undefined) nodes.push(props.badge);
      if (props.title !== undefined) {
        nodes.push(h(Title, props.titleProps ?? null, () => props.title));
      }

      return h(Root, { ...attrs, class: props.class }, () => nodes);
    };
  },
});
// #endregion

export const Announcement = Object.assign(AnnouncementShorthand, {
  Root,
  Title,
});

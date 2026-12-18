import { ark } from "@ark-ui/vue";
import type { MenuItemRootContract } from "@pisagor/contracts";
import { menuItemRecipe, menuRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import {
  defineComponent,
  h,
  type InjectionKey,
  inject,
  type PropType,
  provide,
} from "vue";
import { type ClassValue, createSlotContext } from "../internal";
import { useLocale } from "./provider/context";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "Menu",
  recipe: menuRecipe,
});
// #endregion

// #region Types
export interface MenuRootProps {
  class?: unknown;
}

export interface MenuItemProps extends MenuItemRootContract {
  class?: unknown;
  type?: string;
}

export interface MenuLinkProps {
  active?: boolean;
  class?: unknown;
}

export type MenuProps = MenuRootProps;
// #endregion

type ArkPart = Parameters<typeof h>[0];

// #region Parts
const RootBase = withProvider("nav", { name: "Root" });

const Root = defineComponent({
  inheritAttrs: false,
  name: "Menu",
  setup(_, { attrs, slots }) {
    const { m } = useLocale();

    return () =>
      h(
        RootBase,
        {
          ...attrs,
          "aria-label": m("menu.label", attrs["aria-label"]),
        },
        slots,
      );
  },
});

/** True inside `Menu.List`, so separators render as `<li>`. */
const InsideListKey: InjectionKey<boolean> = Symbol("MenuInsideList");

const ListBase = withContext("ul", {
  defaultProps: { role: "list" },
  name: "List",
});

const List = defineComponent({
  inheritAttrs: false,
  name: "Menu.List",
  setup(_, { attrs, slots }) {
    provide(InsideListKey, true);

    return () => h(ListBase, attrs, slots);
  },
});

const Group = withContext("div", {
  defaultProps: { role: "group" },
  name: "Group",
});

export const GroupLabel = withContext("div", { name: "GroupLabel" });

const Item = defineComponent({
  inheritAttrs: false,
  name: "Menu.Item",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    recipe: {
      default: menuItemRecipe,
      type: Function as PropType<typeof menuItemRecipe>,
    },
    type: { default: "button", type: String },
    variant: {
      default: "default",
      type: String as PropType<"default" | "destructive">,
    },
  },
  setup(props, { attrs, slots: children }) {
    const styles = useStyles();

    return () =>
      h(
        "li",
        {
          class: styles.slots.wrapper(),
          "data-part": "item-wrapper",
          "data-scope": "menu",
        },
        () =>
          h(
            ark.button as ArkPart,
            {
              ...attrs,
              class: cn(props.recipe({ variant: props.variant }), props.class),
              "data-part": "item",
              "data-scope": "menu",
              "data-variant": props.variant,
              type: props.type,
            },
            children,
          ),
      );
  },
});

export const Link = defineComponent({
  inheritAttrs: false,
  name: "Menu.Link",
  props: {
    active: { default: false, type: Boolean },
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots: children }) {
    const styles = useStyles();

    return () =>
      h(
        "li",
        {
          class: styles.slots.wrapper(),
          "data-part": "item-wrapper",
          "data-scope": "menu",
        },
        () =>
          h(
            ark.a as ArkPart,
            {
              ...attrs,
              "aria-current": props.active ? "page" : undefined,
              class: styles.slots.link({ class: cn(props.class) }),
              "data-active": props.active,
              "data-part": "link",
              "data-scope": "menu",
            },
            children,
          ),
      );
  },
});

const SeparatorDiv = withContext("div", {
  defaultProps: { "aria-hidden": true, role: "separator" },
  name: "Separator",
});

const SeparatorItem = withContext("li", {
  defaultProps: { "aria-hidden": true, role: "separator" },
  name: "Separator",
});

const Separator = defineComponent({
  inheritAttrs: false,
  name: "Menu.Separator",
  setup(_, { attrs }) {
    const insideList = inject(InsideListKey, false);

    return () => h(insideList ? SeparatorItem : SeparatorDiv, attrs);
  },
});

const Shortcut = withContext("span", {
  name: "Shortcut",
});
// #endregion

export const Menu = Object.assign(Root, {
  Group,
  GroupLabel,
  Item,
  Link,
  List,
  Root,
  Separator,
  Shortcut,
});

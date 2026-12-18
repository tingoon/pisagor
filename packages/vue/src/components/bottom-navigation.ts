import { ark } from "@ark-ui/vue";
import {
  bottomNavigationItemRecipe,
  bottomNavigationRecipe,
} from "@pisagor/recipes";
import {
  computed,
  defineComponent,
  h,
  type InjectionKey,
  inject,
  provide,
  type Ref,
} from "vue";
import { createSlotContext } from "../utils";
import { useLocale } from "./provider/context";

// #region Anatomy
const {
  withContext: withBottomNavigationContext,
  withProvider: withBottomNavigationProvider,
} = createSlotContext({
  name: "BottomNavigation",
  recipe: bottomNavigationRecipe,
});

const {
  withContext: withBottomNavigationItemContext,
  withProvider: withBottomNavigationItemProvider,
} = createSlotContext({
  name: "BottomNavigation",
  recipe: bottomNavigationItemRecipe,
});

const ValueKey: InjectionKey<Ref<string | undefined>> = Symbol(
  "BottomNavigationValue",
);
// #endregion

// #region Types
export interface BottomNavigationRootProps {
  class?: unknown;
  /**
   * Value of the item for the current page; that item gets
   * `aria-current="page"`.
   */
  value?: string;
}

export type BottomNavigationProps = BottomNavigationRootProps;

export interface BottomNavigationItemProps {
  class?: unknown;
  /** Marks the item as the current page. Defaults to `value === root value`. */
  current?: boolean;
  /** Whether the item is disabled. */
  disabled?: boolean;
  /** Identifier compared with the root `value`. */
  value?: string;
}
const Nav = withBottomNavigationProvider("nav", {
  name: "Root",
});

const Root = defineComponent({
  inheritAttrs: false,
  name: "BottomNavigation",
  props: {
    value: { default: undefined, type: String },
  },
  setup(props, { attrs, slots }) {
    const { m } = useLocale();
    provide(
      ValueKey,
      computed(() => props.value),
    );

    return () =>
      h(Nav, { "aria-label": m("bottomNavigation.label"), ...attrs }, slots);
  },
});

const List = withBottomNavigationContext("div", {
  name: "List",
});

const ItemBase = withBottomNavigationItemProvider(ark.a, {
  name: "Item",
  slot: "item",
});

const Item = defineComponent({
  inheritAttrs: false,
  name: "Item",
  props: {
    current: { default: undefined, type: Boolean },
    disabled: { default: false, type: Boolean },
    value: { default: undefined, type: String },
  },
  setup(props, { attrs, slots }) {
    const rootValue = inject(ValueKey, undefined);

    return () => {
      const root = rootValue?.value;
      const isCurrent =
        props.current ??
        (props.value !== undefined &&
          root !== undefined &&
          props.value === root);

      return h(
        ItemBase,
        {
          ...attrs,
          "aria-current": isCurrent ? "page" : undefined,
          "aria-disabled": props.disabled || undefined,
          "data-current": isCurrent ? "" : undefined,
          "data-disabled": props.disabled ? "" : undefined,
          tabindex: props.disabled ? -1 : attrs.tabindex,
        },
        slots,
      );
    };
  },
});

export const ItemIcon = withBottomNavigationItemContext("span", {
  defaultProps: { "aria-hidden": true },
  name: "ItemIcon",
  slot: "itemIcon",
});

export const ItemLabel = withBottomNavigationItemContext("span", {
  name: "ItemLabel",
  slot: "itemLabel",
});
// #endregion

export const BottomNavigation = Object.assign(Root, {
  Item,
  ItemIcon,
  ItemLabel,
  List,
});

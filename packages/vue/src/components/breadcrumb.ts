import { ark } from "@ark-ui/vue";
import { PhCaretRight } from "@phosphor-icons/vue";
import type {
  BreadcrumbItemRootContract,
  BreadcrumbItemContract,
  BreadcrumbPresetItem as BaseBreadcrumbPresetItem,
  BreadcrumbRootContract,
  BreadcrumbContract,
} from "@pisagor/contracts";
import { breadcrumbItemRecipe, breadcrumbRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../internal";
import { contentProp, slotOrProp } from "../internal/shorthand";
import { useLocale } from "./provider/context";

// #region Anatomy
const {
  withContext: withBreadcrumbContext,
  withProvider: withBreadcrumbProvider,
} = createSlotContext({
  name: "Breadcrumb",
  recipe: breadcrumbRecipe,
});

const {
  withContext: withBreadcrumbItemContext,
  withProvider: withBreadcrumbItemProvider,
} = createSlotContext({
  name: "Item",
  recipe: breadcrumbItemRecipe,
});
// #endregion

// #region Types
export interface BreadcrumbPresetItem extends Omit<
  BaseBreadcrumbPresetItem,
  "label"
> {
  href?: string;
  isCurrentPage?: boolean;
  label: VNodeChild;
}

export interface BreadcrumbRootProps extends Omit<
  BreadcrumbRootContract,
  "items"
> {
  /**
   * Accessible label for the breadcrumb navigation landmark.
   *
   * @defaultValue "Breadcrumb"
   */
  ariaLabel?: string;
}

type ArkPart = Parameters<typeof h>[0];

export interface BreadcrumbItemProps
  extends BreadcrumbItemRootContract, BreadcrumbItemContract {
  class?: unknown;
}
const RootBase = withBreadcrumbProvider("nav", { name: "Root", slot: "root" });

/** Navigation landmark with a localized default `aria-label`. */
const Root = defineComponent({
  inheritAttrs: false,
  name: "Breadcrumb.Root",
  props: {
    ariaLabel: { default: undefined, type: String },
  },
  setup(props, { attrs, slots }) {
    const { m } = useLocale();

    return () =>
      h(
        RootBase as ArkPart,
        { ...attrs, "aria-label": m("breadcrumb.label", props.ariaLabel) },
        slots,
      );
  },
});

const List = withBreadcrumbContext("ol", {
  defaultProps: { role: "list" },
  name: "List",
});

const Item = withBreadcrumbItemProvider("li", {
  name: "Item",
  slot: "item",
});

const Link = withBreadcrumbItemContext(ark.a, {
  name: "Link",
});

const Page = withBreadcrumbItemContext("span", {
  defaultProps: { "aria-current": "page" },
  name: "Page",
});

const Separator = withBreadcrumbContext("li", {
  defaultProps: { "aria-hidden": "true", role: "presentation" },
  name: "Separator",
});

const EllipsisBase = withBreadcrumbContext("span", {
  name: "Ellipsis",
});

/**
 * Collapsed-items marker; render your icon inside. Adds localized screen-reader
 * text.
 */
const Ellipsis = defineComponent({
  inheritAttrs: false,
  name: "Breadcrumb.Ellipsis",
  setup(_, { attrs, slots }) {
    const { m } = useLocale();

    return () =>
      h(EllipsisBase as ArkPart, attrs, () => [
        slots.default?.(),
        h("span", { class: "sr-only" }, m("breadcrumb.more")),
      ]);
  },
});
// #endregion

// #region Shorthand
export interface BreadcrumbProps
  extends BreadcrumbRootProps, BreadcrumbContract {
  items?: BreadcrumbPresetItem[];
  /**
   * Separator content between items; also the `separator` slot.
   *
   * @defaultValue <PhCaretRight />
   */
  separator?: VNodeChild;
}

export const BreadcrumbShorthand = defineComponent({
  inheritAttrs: false,
  name: "Breadcrumb",
  props: {
    ariaLabel: { default: undefined, type: String },
    classNames: {
      default: undefined,
      type: Object as PropType<BreadcrumbProps["classNames"]>,
    },
    items: {
      default: undefined,
      type: Array as PropType<BreadcrumbPresetItem[]>,
    },
    separator: contentProp,
  },
  setup(props, { attrs, slots }) {
    return () => {
      const classNames = props.classNames;
      const separator =
        slotOrProp(slots.separator, props.separator) ?? (() => h(PhCaretRight));

      return h(
        Root,
        {
          ...attrs,
          ariaLabel: props.ariaLabel,
          class: cn(classNames?.root, attrs.class as ClassValue),
        },
        () =>
          props.items
            ? h(List, { class: classNames?.list }, () =>
                props.items?.flatMap((item, index) => {
                  const key = item.href ?? String(item.label);
                  const nodes = [
                    h(Item, { key }, () =>
                      item.isCurrentPage
                        ? h(Page, null, () => item.label)
                        : item.href
                          ? h(Link, { href: item.href }, () => item.label)
                          : item.label,
                    ),
                  ];

                  if (index > 0) {
                    nodes.unshift(
                      h(
                        Separator,
                        {
                          class: classNames?.separator,
                          key: `separator-${key}`,
                        },
                        separator,
                      ),
                    );
                  }

                  return nodes;
                }),
              )
            : undefined,
      );
    };
  },
});
// #endregion

export const Breadcrumb = Object.assign(BreadcrumbShorthand, {
  Ellipsis,
  Item,
  Link,
  List,
  Page,
  Root,
  Separator,
});

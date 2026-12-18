import { Listbox as ListboxPrimitive, createListCollection } from "@ark-ui/vue";
import type {
  CollectionItem,
  ListCollection,
  ListboxRootProps as ArkListboxRootProps,
} from "@ark-ui/vue";
import type {
  ListboxItemRootContract,
  ListboxPresetItem as BaseListboxPresetItem,
  ListboxContract,
  ListboxRootContract,
} from "@pisagor/contracts";
import {
  dropdownMenuRecipe,
  listboxItemRecipe,
  listboxRecipe,
} from "@pisagor/recipes";
import { defineComponent, h, type PropType } from "vue";
import { type ClassValue, createSlotContext } from "../internal";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext: withListboxContext, withProvider: withListboxProvider } =
  createSlotContext({
    name: "Listbox",
    recipe: listboxRecipe,
  });

const {
  withContext: withListboxItemContext,
  withProvider: withListboxItemProvider,
} = createSlotContext({
  name: "Listbox",
  recipe: listboxItemRecipe,
});
// #endregion

// #region Types
interface ListboxPresetItem extends Omit<BaseListboxPresetItem, "label"> {
  label: string;
  value: string;
  disabled?: boolean;
}

export type ListboxRootProps<T extends CollectionItem = CollectionItem> = Omit<
  ArkListboxRootProps<T>,
  "collection" | "onValueChange"
> & {
  collection?: ListCollection<T>;
  onValueChange?: (value: string | string[]) => void;
} & Omit<ListboxRootContract, "emptyText" | "items">;

export interface ListboxItemProps extends ListboxItemRootContract {
  class?: ClassValue;
}
type ArkPart = Parameters<typeof h>[0];

const RootBase = withListboxProvider(ListboxPrimitive.Root, {
  name: "Root",
  slot: "root",
});

/** Root; `onValueChange` receives the selected value(s) directly. */
const Root = defineComponent({
  inheritAttrs: false,
  name: "Listbox.Root",
  props: {
    onValueChange: {
      default: undefined,
      type: Function as PropType<ListboxRootProps["onValueChange"]>,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        RootBase as ArkPart,
        {
          ...attrs,
          onValueChange: props.onValueChange
            ? (details: { value: string | string[] }) =>
                props.onValueChange?.(details.value)
            : undefined,
        },
        slots,
      );
  },
});

const Content = withListboxContext(ListboxPrimitive.Content, {
  name: "Content",
});

const Item = withListboxItemProvider<ListboxItemRootContract>(
  ListboxPrimitive.Item,
  { name: "Item", slot: "item" },
);

const ItemText = withListboxItemContext(ListboxPrimitive.ItemText, {
  name: "ItemText",
  slot: "itemText",
});

const ItemGroup = withListboxContext(ListboxPrimitive.ItemGroup, {
  name: "ItemGroup",
});

const ItemGroupLabel = withListboxContext(ListboxPrimitive.ItemGroupLabel, {
  name: "ItemGroupLabel",
});

const ValueText = withListboxContext(ListboxPrimitive.ValueText, {
  name: "ValueText",
});

/** Selected-item indicator; render your own icon inside. */
export const ItemIndicator = withListboxItemContext(
  ListboxPrimitive.ItemIndicator,
  { name: "ItemIndicator", slot: "itemIndicator" },
);

const EmptyBase = withListboxContext(ListboxPrimitive.Empty, {
  name: "Empty",
});

/** Empty state with localized default text. */
const Empty = defineComponent({
  inheritAttrs: false,
  name: "Listbox.Empty",
  setup(_, { attrs, slots }) {
    const { m } = useLocale();

    return () =>
      h(
        EmptyBase as ArkPart,
        attrs,
        () => slots.default?.() ?? m("listbox.empty"),
      );
  },
});

const Shortcut = defineComponent({
  inheritAttrs: false,
  name: "Listbox.Shortcut",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        "span",
        {
          ...attrs,
          class: dropdownMenuRecipe().shortcut({ class: props.class }),
          "data-part": "shortcut",
          "data-scope": "listbox",
        },
        slots.default?.(),
      );
  },
});
// #endregion

// #region Shorthand
export interface ListboxProps
  extends Omit<ListboxRootProps, "children">, ListboxContract {
  emptyText?: string;
  items?: ListboxPresetItem[];
}

export const ListboxShorthand = defineComponent({
  inheritAttrs: false,
  name: "Listbox",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    collection: {
      default: undefined,
      type: Object as PropType<ListCollection<CollectionItem> | undefined>,
    },
    /** Content shown when there are no items. */
    emptyText: { default: undefined, type: String },
    items: {
      default: undefined,
      type: Array as PropType<ListboxPresetItem[] | undefined>,
    },
    onValueChange: {
      default: undefined,
      type: Function as PropType<ListboxRootProps["onValueChange"]>,
    },
  },
  setup(props, { attrs }) {
    return () => {
      const items = props.items ?? [];
      const collection =
        props.collection ??
        createListCollection({
          items,
          itemToString: (item) => item.label,
          itemToValue: (item) => item.value,
        });

      return h(
        Root as ArkPart,
        {
          ...attrs,
          class: props.class,
          collection,
          onValueChange: props.onValueChange,
        },
        () =>
          h(Content as ArkPart, null, () => [
            h(Empty as ArkPart, null, () => props.emptyText),
            ...items.map((item) =>
              h(Item as ArkPart, { item, key: item.value }, () =>
                h(ItemText as ArkPart, null, () => item.label),
              ),
            ),
          ]),
      );
    };
  },
});
// #endregion

export type {
  ListboxContentProps,
  ListboxEmptyProps,
  ListboxItemGroupLabelProps,
  ListboxItemGroupProps,
  ListboxItemIndicatorProps,
  ListboxItemTextProps,
  ListboxValueTextProps,
} from "@ark-ui/vue";
export { createListCollection };

export const Listbox = Object.assign(ListboxShorthand, {
  Content,
  Empty,
  Item,
  ItemGroup,
  ItemGroupLabel,
  ItemIndicator,
  ItemText,
  Root,
  Shortcut,
  ValueText,
});

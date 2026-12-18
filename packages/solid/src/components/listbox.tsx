import {
  Listbox as ListboxPrimitive,
  createListCollection,
} from "@ark-ui/solid";
import type {
  CollectionItem,
  ListboxContentProps,
  ListboxEmptyProps,
  ListboxItemGroupLabelProps,
  ListboxItemGroupProps as ListboxItemGroupPrimitiveProps,
  ListboxItemIndicatorProps,
  ListboxItemProps as ListboxItemPrimitiveProps,
  ListboxItemTextProps,
  ListboxRootProps as ListboxRootPrimitiveProps,
  ListboxValueTextProps,
} from "@ark-ui/solid";
import type {
  ListboxItemRootContract,
  ListboxPresetItem as BaseListboxPresetItem,
  ListboxContract,
} from "@pisagor/contracts";
import {
  dropdownMenuRecipe,
  listboxItemRecipe,
  listboxRecipe,
} from "@pisagor/recipes";
import type { JSX } from "solid-js";
import { createMemo, For, splitProps } from "solid-js";
import { createSlotContext } from "../internal";
import type { DropdownMenuShortcutProps } from "./dropdown-menu";
import { useLocale } from "./provider/context";

// #region Anatomy
const { Context: ListboxStylesContext, withContext: withListboxContext } =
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
interface ListboxPresetItem
  extends CollectionItem, Omit<BaseListboxPresetItem, "label"> {
  label: string;
}

export type ListboxRootProps<T extends CollectionItem = CollectionItem> = Omit<
  ListboxRootPrimitiveProps<T>,
  "onValueChange"
> & {
  onValueChange?: (value: string | string[]) => void;
} & Omit<"emptyText" | "items">;

export type ListboxItemProps = ListboxItemPrimitiveProps &
  ListboxItemRootContract;
export function Root<T extends CollectionItem = CollectionItem>(
  props: ListboxRootProps<T>,
): JSX.Element {
  const [local, rest] = splitProps(props as ListboxRootProps, [
    "onValueChange",
    "recipe",
    "class",
  ]);

  const slots = createMemo(() => (local.recipe ?? listboxRecipe)());

  return (
    <ListboxStylesContext
      value={{
        get slots() {
          return slots();
        },
        variants: {},
      }}
    >
      <ListboxPrimitive.Root
        {...rest}
        class={slots().base({ class: local.class })}
        onValueChange={
          local.onValueChange
            ? (details) => local.onValueChange?.(details.value)
            : undefined
        }
      />
    </ListboxStylesContext>
  );
}

const Content = withListboxContext<ListboxContentProps>(
  ListboxPrimitive.Content,
  { name: "Content" },
);

const Item = withListboxItemProvider<ListboxItemProps>(ListboxPrimitive.Item, {
  name: "Item",
  slot: "item",
});

export const ItemText = withListboxItemContext<ListboxItemTextProps>(
  ListboxPrimitive.ItemText,
  { name: "ItemText", slot: "itemText" },
);

export const ItemGroup = withListboxContext<ListboxItemGroupPrimitiveProps>(
  ListboxPrimitive.ItemGroup,
  { name: "ItemGroup" },
);

export const ItemGroupLabel = withListboxContext<ListboxItemGroupLabelProps>(
  ListboxPrimitive.ItemGroupLabel,
  { name: "ItemGroupLabel" },
);

export const ValueText = withListboxContext<ListboxValueTextProps>(
  ListboxPrimitive.ValueText,
  { name: "ValueText" },
);

/** Selected-item indicator; render your own icon inside. */
export const ItemIndicator = withListboxItemContext<ListboxItemIndicatorProps>(
  ListboxPrimitive.ItemIndicator,
  { name: "ItemIndicator", slot: "itemIndicator" },
);

const EmptyBase = withListboxContext<ListboxEmptyProps>(
  ListboxPrimitive.Empty,
  { name: "Empty" },
);

/** Empty state with localized default text. */
export function Empty(props: ListboxEmptyProps): JSX.Element {
  const { m } = useLocale();
  const [local, rest] = splitProps(props, ["children"]);

  return (
    <EmptyBase {...rest}>{local.children || m("listbox.empty")}</EmptyBase>
  );
}

export function Shortcut(props: DropdownMenuShortcutProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);

  return (
    <span
      {...rest}
      class={dropdownMenuRecipe().shortcut({ class: local.class })}
      data-listbox-shortcut=""
    />
  );
}
// #endregion

// #region Shorthand
export interface ListboxProps
  extends Omit<ListboxRootProps, "children" | "collection">, ListboxContract {
  collection?: ListboxRootProps["collection"];
  emptyText?: JSX.Element;
  items?: ListboxPresetItem[];
}

export function ListboxShorthand(props: ListboxProps): JSX.Element {
  const [local, rest] = splitProps(props, ["collection", "items", "emptyText"]);
  const items = createMemo(() => local.items ?? []);
  const collection = createMemo(
    () =>
      local.collection ??
      createListCollection({
        items: items(),
        itemToString: (item) => item.label,
        itemToValue: (item) => item.value,
      }),
  );

  return (
    <Root {...rest} collection={collection()}>
      <Content>
        <Empty>{local.emptyText}</Empty>
        <For each={items()}>
          {(item) => (
            <Item item={item}>
              <ItemText>{item.label}</ItemText>
            </Item>
          )}
        </For>
      </Content>
    </Root>
  );
}
// #endregion

export {
  type ListboxContentProps,
  type ListboxEmptyProps,
  type ListboxItemGroupProps,
  type ListboxItemGroupLabelProps,
  type ListboxItemIndicatorProps,
  type ListboxItemTextProps,
  type ListboxValueTextProps,
  createListCollection,
} from "@ark-ui/solid";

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

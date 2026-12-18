import { Listbox as ArkListbox } from "@ark-ui/react/listbox";
import { createListCollection } from "@ark-ui/react/collection";
import type { CollectionItem } from "@ark-ui/react/collection";
import type {
  ListboxItemContract,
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

import type { ComponentPropsWithRef, ReactNode } from "react";
import { createSlotContext } from "../utils";
import { useLocale } from "./provider/context";

interface PresetItem
  extends CollectionItem, Omit<BaseListboxPresetItem, "label"> {
  label: string;
}

export type ListboxRootProps<T extends CollectionItem = CollectionItem> = Omit<
  ArkListbox.RootProps<T>,
  "onValueChange"
> & {
  onValueChange?: (value: string | string[]) => void;
} & ListboxRootContract;

export type ListboxItemProps = ArkListbox.ItemProps &
  ListboxItemRootContract &
  ListboxItemContract;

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

function Root<T extends CollectionItem = CollectionItem>({
  recipe = listboxRecipe,
  className,
  children,
  onValueChange,
  ...rest
}: ListboxRootProps<T>) {
  const slots = recipe();

  return (
    <ListboxStylesContext value={{ slots, variants: {} as never }}>
      <ArkListbox.Root
        {...rest}
        className={slots.root({ className })}
        onValueChange={
          onValueChange ? (details) => onValueChange(details.value) : undefined
        }
      >
        {children}
      </ArkListbox.Root>
    </ListboxStylesContext>
  );
}

const Content = withListboxContext(ArkListbox.Content, "content");

const Item = withListboxItemProvider(ArkListbox.Item, {
  slot: "item",
  name: "Item",
});

const ItemText = withListboxItemContext(ArkListbox.ItemText, {
  slot: "itemText",
  name: "ItemText",
});

const ItemGroup = withListboxContext(ArkListbox.ItemGroup, "itemGroup");

const ItemGroupLabel = withListboxContext(
  ArkListbox.ItemGroupLabel,
  "itemGroupLabel",
);

const ValueText = withListboxContext(ArkListbox.ValueText, "valueText");

/** Selected-item indicator; render your own icon inside. */
const ItemIndicator = withListboxItemContext(ArkListbox.ItemIndicator, {
  slot: "itemIndicator",
  name: "ItemIndicator",
});

const EmptyBase = withListboxContext(ArkListbox.Empty, "empty");

/** Empty state with localized default text. */
function Empty({ children, ...rest }: ArkListbox.EmptyProps) {
  const { m } = useLocale();

  return <EmptyBase {...rest}>{children || m("listbox.empty")}</EmptyBase>;
}

function Shortcut({ className, ...rest }: ComponentPropsWithRef<"span">) {
  return (
    <span
      {...rest}
      className={dropdownMenuRecipe().shortcut({ className })}
      data-listbox-shortcut=""
    />
  );
}
// #endregion

// #region Shorthand
export interface ListboxProps
  extends Omit<ListboxRootProps, "children" | "collection">, ListboxContract {
  collection?: ListboxRootProps["collection"];
  emptyText?: ReactNode;
  items?: PresetItem[];
}

function ListboxShorthand({
  collection: collectionProp,
  emptyText,
  items = [],
  ...rest
}: ListboxProps) {
  const collection =
    collectionProp ??
    createListCollection({
      items,
      itemToString: (item) => item.label,
      itemToValue: (item) => item.value,
    });

  return (
    <Root {...rest} collection={collection}>
      <Content>
        <Empty>{emptyText}</Empty>
        {items.map((item) => (
          <Item item={item} key={item.value}>
            <ItemText>{item.label}</ItemText>
          </Item>
        ))}
      </Content>
    </Root>
  );
}
// #endregion

// #region Display Names
Root.displayName = "Listbox.Root";
Empty.displayName = "Listbox.Empty";
Shortcut.displayName = "Listbox.Shortcut";
// #endregion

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

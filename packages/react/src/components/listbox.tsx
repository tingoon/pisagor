import { Listbox as ArkListbox } from "@ark-ui/react/listbox";
import { createListCollection } from "@ark-ui/react/collection";
import type { CollectionItem } from "@ark-ui/react/collection";
import type {
  ListboxEmptyProps,
  ListboxItemProps as ListboxItemPrimitiveProps,
  ListboxRootProps as ListboxRootPrimitiveProps,
} from "@ark-ui/react/listbox";
import type {
  ListboxItemRootContract,
  ListboxItemContract,
  ListboxPresetItem as BaseListboxPresetItem,
  ListboxRootContract,
  ListboxContract,
} from "@pisagor/contracts";
import {
  dropdownMenuRecipe,
  listboxItemRecipe,
  listboxRecipe,
} from "@pisagor/recipes";

import type { ReactNode } from "react";
import { createSlotContext } from "../internal";
import type { DropdownMenuShortcutProps } from "./dropdown-menu";
import { useLocale } from "./provider/context";

// #region Context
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
} & Omit<ListboxRootContract, "emptyText" | "items">;

export interface ListboxProps
  extends Omit<ListboxRootProps, "children" | "collection">, ListboxContract {
  collection?: ListboxRootProps["collection"];
  emptyText?: ReactNode;
  items?: ListboxPresetItem[];
}

export type ListboxItemProps = ListboxItemPrimitiveProps &
  ListboxItemRootContract &
  ListboxItemContract;

// #endregion

// #region Anatomy
export function ListboxRoot<T extends CollectionItem = CollectionItem>({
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

export const ListboxContent = withListboxContext(ArkListbox.Content, "content");

export const ListboxItem = withListboxItemProvider(ArkListbox.Item, {
  slot: "root",
  name: "Item",
});

export const ListboxItemText = withListboxItemContext(ArkListbox.ItemText, {
  slot: "text",
  name: "ItemText",
});

export const ListboxItemGroup = withListboxContext(
  ArkListbox.ItemGroup,
  "itemGroup",
);

export const ListboxItemGroupLabel = withListboxContext(
  ArkListbox.ItemGroupLabel,
  "itemGroupLabel",
);

export const ListboxValueText = withListboxContext(
  ArkListbox.ValueText,
  "valueText",
);

/** Selected-item indicator; render your own icon inside. */
export const ListboxItemIndicator = withListboxItemContext(
  ArkListbox.ItemIndicator,
  { slot: "indicator", name: "ItemIndicator" },
);

const ListboxEmptyBase = withListboxContext(ArkListbox.Empty, "empty");

/** Empty state with localized default text. */
export function ListboxEmpty({ children, ...rest }: ListboxEmptyProps) {
  const { m } = useLocale();

  return (
    <ListboxEmptyBase {...rest}>
      {children || m("listbox.empty")}
    </ListboxEmptyBase>
  );
}

export function ListboxShortcut({
  className,
  ...rest
}: DropdownMenuShortcutProps) {
  return (
    <span
      {...rest}
      className={dropdownMenuRecipe().shortcut({ className })}
      data-part="shortcut"
      data-scope="listbox"
    />
  );
}
// #endregion

// #region Shorthand
export function ListboxShorthand({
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
    <ListboxRoot {...rest} collection={collection}>
      <ListboxContent>
        <ListboxEmpty>{emptyText}</ListboxEmpty>
        {items.map((item) => (
          <ListboxItem item={item} key={item.value}>
            <ListboxItemText>{item.label}</ListboxItemText>
          </ListboxItem>
        ))}
      </ListboxContent>
    </ListboxRoot>
  );
}
// #endregion

// #region Display Names
ListboxRoot.displayName = "Listbox.Root";
ListboxEmpty.displayName = "Listbox.Empty";
ListboxShortcut.displayName = "Listbox.Shortcut";

// #endregion

export type {
  ListboxContentProps,
  ListboxEmptyProps,
  ListboxItemGroupProps,
  ListboxItemGroupLabelProps,
  ListboxItemIndicatorProps,
  ListboxItemTextProps,
  ListboxValueTextProps,
} from "@ark-ui/react/listbox";
export { createListCollection };

export const Listbox = Object.assign(ListboxShorthand, {
  Content: ListboxContent,
  Empty: ListboxEmpty,
  Item: ListboxItem,
  ItemGroup: ListboxItemGroup,
  ItemGroupLabel: ListboxItemGroupLabel,
  ItemIndicator: ListboxItemIndicator,
  ItemText: ListboxItemText,
  Root: ListboxRoot,
  Shortcut: ListboxShortcut,
  ValueText: ListboxValueText,
});

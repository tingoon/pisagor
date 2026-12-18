import type { CollectionItem } from "@ark-ui/solid";
import type { JSX } from "solid-js";
import { splitProps } from "solid-js";
import type {
  ComboboxClearTriggerProps,
  ComboboxContentProps,
  ComboboxControlProps,
  ComboboxEmptyProps,
  ComboboxInputProps,
  ComboboxItemGroupLabelProps,
  ComboboxItemGroupProps,
  ComboboxItemProps,
  ComboboxListProps,
  ComboboxRootProps,
  ComboboxTriggerProps,
} from "./combobox";
import { Combobox } from "./combobox";
import { Separator, type SeparatorProps } from "./separator";

interface AutocompletePresetItem {
  label: string;
  value: string;
}

export type AutocompleteRootProps<T extends CollectionItem = CollectionItem> =
  ComboboxRootProps<T>;

export function Root<T extends CollectionItem = CollectionItem>(
  props: AutocompleteRootProps<T>,
): JSX.Element {
  return (
    <Combobox.Root {...props} allowCustomValue inputBehavior="autocomplete" />
  );
}

export function Control(props: ComboboxControlProps): JSX.Element {
  return <Combobox.Control {...props} />;
}

export function Input(props: ComboboxInputProps): JSX.Element {
  return <Combobox.Input {...props} />;
}

export function ItemGroupLabel(
  props: ComboboxItemGroupLabelProps,
): JSX.Element {
  return <Combobox.ItemGroupLabel {...props} />;
}

export function Item(props: ComboboxItemProps): JSX.Element {
  return <Combobox.Item {...props} />;
}

export function Content(props: ComboboxContentProps): JSX.Element {
  return <Combobox.Content {...props} />;
}

export function Trigger(props: ComboboxTriggerProps): JSX.Element {
  return <Combobox.Trigger {...props} />;
}

export function ClearTrigger(props: ComboboxClearTriggerProps): JSX.Element {
  return <Combobox.ClearTrigger {...props} />;
}

export function ItemGroup(props: ComboboxItemGroupProps): JSX.Element {
  return <Combobox.ItemGroup {...props} />;
}

export function Empty(props: ComboboxEmptyProps): JSX.Element {
  return <Combobox.Empty {...props} />;
}

export function List(props: ComboboxListProps): JSX.Element {
  return <Combobox.List {...props} />;
}

export function Collection(props: ComboboxListProps): JSX.Element {
  return <Combobox.List {...props} />;
}

export function Separator(props: SeparatorProps): JSX.Element {
  return <Separator {...props} data-autocomplete-separator="" />;
}

export interface AutocompleteProps extends Omit<
  AutocompleteRootProps,
  "children" | "collection" | "onValueChange"
> {
  /**
   * Whether to show a clear button when the input has a value.
   *
   * @defaultValue false
   */
  clearable?: boolean;
  id?: string;
  items?: Array<AutocompletePresetItem | string>;
  placeholder?: string;
  /** Input size. Defaults to `md`. */
  size?: "sm" | "md" | "lg";
  /** Visual shell variant. Defaults to `primary`. */
  variant?: "primary" | "secondary";
  onValueChange?: (value: string[]) => void;
}

export function AutocompleteShorthand(props: AutocompleteProps): JSX.Element {
  const [local, rest] = splitProps(props, ["clearable", "items"]);

  return (
    <Combobox
      {...rest}
      allowCustomValue
      clearable={local.clearable}
      inputBehavior="autocomplete"
      items={local.items}
      showTrigger={false}
    />
  );
}

export const Autocomplete = Object.assign(AutocompleteShorthand, {
  ClearTrigger,
  Collection,
  Content,
  Control,
  Empty,
  Input,
  Item,
  ItemGroup,
  ItemGroupLabel,
  List,
  Root,
  Separator,
  Trigger,
});

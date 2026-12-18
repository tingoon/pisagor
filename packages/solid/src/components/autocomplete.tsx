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
import { Separator as SeparatorLine, type SeparatorProps } from "./separator";

interface AutocompletePresetItem {
  label: string;
  value: string;
}

export type AutocompleteRootProps<T extends CollectionItem = CollectionItem> =
  ComboboxRootProps<T>;

function Root<T extends CollectionItem = CollectionItem>(
  props: AutocompleteRootProps<T>,
): JSX.Element {
  return (
    <Combobox.Root {...props} allowCustomValue inputBehavior="autocomplete" />
  );
}

function Control(props: ComboboxControlProps): JSX.Element {
  return <Combobox.Control {...props} />;
}

function Input(props: ComboboxInputProps): JSX.Element {
  return <Combobox.Input {...props} />;
}

function ItemGroupLabel(props: ComboboxItemGroupLabelProps): JSX.Element {
  return <Combobox.ItemGroupLabel {...props} />;
}

function Item(props: ComboboxItemProps): JSX.Element {
  return <Combobox.Item {...props} />;
}

function Content(props: ComboboxContentProps): JSX.Element {
  return <Combobox.Content {...props} />;
}

function Trigger(props: ComboboxTriggerProps): JSX.Element {
  return <Combobox.Trigger {...props} />;
}

function ClearTrigger(props: ComboboxClearTriggerProps): JSX.Element {
  return <Combobox.ClearTrigger {...props} />;
}

function ItemGroup(props: ComboboxItemGroupProps): JSX.Element {
  return <Combobox.ItemGroup {...props} />;
}

function Empty(props: ComboboxEmptyProps): JSX.Element {
  return <Combobox.Empty {...props} />;
}

function List(props: ComboboxListProps): JSX.Element {
  return <Combobox.List {...props} />;
}

function Collection(props: ComboboxListProps): JSX.Element {
  return <Combobox.List {...props} />;
}

function Separator(props: SeparatorProps): JSX.Element {
  return <SeparatorLine {...props} data-autocomplete-separator="" />;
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

function AutocompleteShorthand(props: AutocompleteProps): JSX.Element {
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

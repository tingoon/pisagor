import type { CollectionItem } from "@ark-ui/react/collection";
import type { FormControlVariant } from "../internal";
import type { ComboboxProps, ComboboxRootProps } from "./combobox";
import { Combobox } from "./combobox";
import { type SeparatorProps } from "./separator";

interface PresetItem {
  label: string;
  value: string;
}

export type AutocompleteRootProps<T extends CollectionItem = CollectionItem> =
  ComboboxRootProps<T>;

// #region Anatomy
function Root<T extends CollectionItem = CollectionItem>(
  props: AutocompleteRootProps<T>,
) {
  return (
    <Combobox.Root
      {...(props as ComboboxRootProps)}
      allowCustomValue
      inputBehavior="autocomplete"
    />
  );
}

const Control = Combobox.Control;
const Input = Combobox.Input;
const ItemGroupLabel = Combobox.ItemGroupLabel;
const Item = Combobox.Item;
const Content = Combobox.Content;
const Trigger = Combobox.Trigger;
const ClearTrigger = Combobox.ClearTrigger;
const ItemGroup = Combobox.ItemGroup;
const Empty = Combobox.Empty;
const List = Combobox.List;
const Collection = Combobox.List;

function Separator(props: SeparatorProps) {
  return <Separator {...props} data-autocomplete-separator="" />;
}
// #endregion

// #region Shorthand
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
  items?: Array<PresetItem | string>;
  /** Placeholder for the shorthand field. */
  placeholder?: string;
  /** Input size. Defaults to `md`. */
  size?: "sm" | "md" | "lg";
  /** Visual shell variant. Defaults to `primary`. */
  variant?: FormControlVariant;
  onValueChange?: (value: string[]) => void;
}

function AutocompleteShorthand({
  clearable,
  items,
  placeholder,
  size,
  variant,
  onValueChange,
  ...rest
}: AutocompleteProps) {
  return (
    <Combobox
      {...(rest as ComboboxProps)}
      allowCustomValue
      clearable={clearable}
      inputBehavior="autocomplete"
      items={items}
      onValueChange={onValueChange}
      placeholder={placeholder}
      showTrigger={false}
      size={size}
      variant={variant}
    />
  );
}
// #endregion

// #region Display Names
Root.displayName = "Autocomplete.Root";
Separator.displayName = "Autocomplete.Separator";
// #endregion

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

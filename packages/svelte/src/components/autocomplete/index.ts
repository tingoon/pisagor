import { Combobox } from "../combobox";
import AutocompleteShorthand from "./autocomplete.svelte";
import Root from "./autocomplete-root.svelte";
import Separator from "./autocomplete-separator.svelte";

export const Autocomplete = Object.assign(AutocompleteShorthand, {
  ClearTrigger: Combobox.ClearTrigger,
  Collection: Combobox.List,
  Content: Combobox.Content,
  Control: Combobox.Control,
  Empty: Combobox.Empty,
  Input: Combobox.Input,
  Item: Combobox.Item,
  ItemGroup: Combobox.ItemGroup,
  ItemGroupLabel: Combobox.ItemGroupLabel,
  List: Combobox.List,
  Root,
  Separator,
  Trigger: Combobox.Trigger,
});

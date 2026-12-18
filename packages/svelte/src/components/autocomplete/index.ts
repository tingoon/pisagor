import { Combobox } from "../combobox";
import AutocompleteShorthand from "./autocomplete.svelte";
import Root from "./autocomplete-root.svelte";
import Separator from "./autocomplete-separator.svelte";
export const Autocomplete = Object.assign(AutocompleteShorthand, {
  ClearTrigger: Combobox,
  Collection: Combobox,
  Content: Combobox,
  Control: Combobox,
  Empty: Combobox,
  Input: Combobox,
  Item: Combobox,
  ItemGroup: Combobox,
  ItemGroupLabel: Combobox,
  List: Combobox,
  Root,
  Separator,
  Trigger: Combobox,
});

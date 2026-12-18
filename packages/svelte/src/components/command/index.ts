import ComboboxInput from "../combobox/combobox-input.svelte";
import ComboboxItem from "../combobox/combobox-item.svelte";
import ComboboxItemGroup from "../combobox/combobox-item-group.svelte";
import ComboboxItemGroupLabel from "../combobox/combobox-item-group-label.svelte";
import CommandShorthand from "./command.svelte";
import Content from "./command-content.svelte";
import Control from "./command-control.svelte";
import Dialog from "./command-dialog.svelte";
import Empty from "./command-empty.svelte";
import Footer from "./command-footer.svelte";
import List from "./command-list.svelte";
import Root from "./command-root.svelte";
import Separator from "./command-separator.svelte";
import Shortcut from "./command-shortcut.svelte";

export type { CommandItem } from "./command.types";

export const Command = Object.assign(CommandShorthand, {
  Content,
  Control,
  Dialog,
  Empty,
  Footer,
  Input: ComboboxInput,
  Item: ComboboxItem,
  ItemGroup: ComboboxItemGroup,
  ItemGroupLabel: ComboboxItemGroupLabel,
  List,
  Root,
  Separator,
  Shortcut,
});

import ListboxShorthand from "./listbox.svelte";
import Content from "./listbox-content.svelte";
import Empty from "./listbox-empty.svelte";
import Item from "./listbox-item.svelte";
import ItemGroup from "./listbox-item-group.svelte";
import ItemGroupLabel from "./listbox-item-group-label.svelte";
import ItemIndicator from "./listbox-item-indicator.svelte";
import ItemText from "./listbox-item-text.svelte";
import Root from "./listbox-root.svelte";
import Shortcut from "./listbox-shortcut.svelte";
import ValueText from "./listbox-value-text.svelte";

export type {
  ListboxContentProps,
  ListboxEmptyProps,
  ListboxItemGroupLabelProps,
  ListboxItemGroupProps,
  ListboxItemIndicatorProps,
  ListboxItemTextProps,
  ListboxValueTextProps,
} from "@ark-ui/svelte";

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

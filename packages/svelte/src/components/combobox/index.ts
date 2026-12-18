import { Combobox as ComboboxPrimitive } from "@ark-ui/svelte";
import ComboboxShorthand from "./combobox.svelte";
import ClearTrigger from "./combobox-clear-trigger.svelte";
import Content from "./combobox-content.svelte";
import Control from "./combobox-control.svelte";
import Empty from "./combobox-empty.svelte";
import Input from "./combobox-input.svelte";
import Item from "./combobox-item.svelte";
import ItemGroup from "./combobox-item-group.svelte";
import ItemGroupLabel from "./combobox-item-group-label.svelte";
import ItemIndicator from "./combobox-item-indicator.svelte";
import List from "./combobox-list.svelte";
import Positioner from "./combobox-positioner.svelte";
import Root from "./combobox-root.svelte";
import Trigger from "./combobox-trigger.svelte";

export const Combobox = Object.assign(ComboboxShorthand, {
  ClearTrigger,
  Content,
  Context: ComboboxPrimitive.Context,
  Control,
  Empty,
  Input,
  Item,
  ItemGroup,
  ItemGroupLabel,
  ItemIndicator,
  List,
  Positioner,
  Root,
  Trigger,
});

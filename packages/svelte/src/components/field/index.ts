import Content from "./field-content.svelte";
import Description from "./field-description.svelte";
import Error from "./field-error.svelte";
import Group from "./field-group.svelte";
import Helper from "./field-helper.svelte";
import Label from "./field-label.svelte";
import Legend from "./field-legend.svelte";
import RequiredIndicator from "./field-required-indicator.svelte";
import Root from "./field-root.svelte";
import Separator from "./field-separator.svelte";
import Set from "./field-set.svelte";
import Title from "./field-title.svelte";

export const Field = Object.assign(Root, {
  Content,
  Description,
  Error,
  Group,
  Helper,
  Label,
  Legend,
  RequiredIndicator,
  Separator,
  Set,
  Title,
});

export { useField, useFieldSlots } from "./field.context";

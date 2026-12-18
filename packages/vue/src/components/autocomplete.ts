import type {
  CollectionItem,
  ComboboxInputValueChangeDetails,
  ListCollection,
} from "@ark-ui/vue";
import { defineComponent, h, type PropType } from "vue";
import type { ClassValue } from "../internal";
import type { ComboboxProps, ComboboxRootProps } from "./combobox";
import { Combobox } from "./combobox";
import { Separator as SeparatorPrimitive } from "./separator";

type FormControlVariant = "primary" | "secondary";

// #region Types
interface AutocompletePresetItem {
  label: string;
  value: string;
}

export type AutocompleteRootProps<T extends CollectionItem = CollectionItem> =
  Omit<ComboboxRootProps<T>, "children"> & {
    collection?: ListCollection<T>;
  } & {
    variant?: FormControlVariant;
  };
// #endregion

// #region Parts
type ArkPart = Parameters<typeof h>[0];

const Root = defineComponent({
  inheritAttrs: false,
  name: "Root",
  props: {
    onInputValueChange: {
      default: undefined,
      type: Function as PropType<
        (details: ComboboxInputValueChangeDetails) => void
      >,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        Combobox.Root as ArkPart,
        {
          ...attrs,
          allowCustomValue: true,
          inputBehavior: "autocomplete",
          onInputValueChange: props.onInputValueChange,
        },
        slots,
      );
  },
});

const Control = defineComponent({
  inheritAttrs: false,
  name: "Control",
  setup(_, { attrs, slots }) {
    return () =>
      h(Combobox.Control as ArkPart, { ...attrs }, () => slots.default?.());
  },
});

const Input = Combobox.Input;

const ItemGroup = Combobox.ItemGroup;
const ItemGroupLabel = Combobox.ItemGroupLabel;
const Item = Combobox.Item;
const Content = Combobox.Content;
const Trigger = Combobox.Trigger;
const ClearTrigger = Combobox.ClearTrigger;
const Empty = Combobox.Empty;

const List = Combobox.List;
const Collection = Combobox.List;

const SeparatorPart = defineComponent({
  inheritAttrs: false,
  name: "Separator",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        SeparatorPrimitive as ArkPart,
        {
          ...attrs,
          class: props.class,
          dataPart: "separator",
          dataScope: "autocomplete",
        },
        () => slots.default?.(),
      );
  },
});

export interface AutocompleteProps extends Omit<
  AutocompleteRootProps,
  "children" | "collection"
> {
  /**
   * Whether to show a clear button when the input has a value.
   *
   * @defaultValue false
   */
  clearable?: boolean;
  items?: Array<AutocompletePresetItem | string>;
  placeholder?: string;
  /** Input size. Defaults to `md`. */
  size?: ComboboxProps["size"];
  /** Visual shell variant. Defaults to `primary`. */
  variant?: FormControlVariant;
}

export const AutocompleteShorthand = defineComponent({
  inheritAttrs: false,
  name: "PisagorAutocomplete",
  props: {
    clearable: { default: false, type: Boolean },
    items: {
      default: undefined,
      type: Array as PropType<AutocompleteProps["items"]>,
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(Combobox as ArkPart, {
        ...attrs,
        allowCustomValue: true,
        clearable: props.clearable,
        inputBehavior: "autocomplete",
        items: props.items,
        showTrigger: false,
      });
  },
});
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
  Separator: SeparatorPart,
  Trigger,
});

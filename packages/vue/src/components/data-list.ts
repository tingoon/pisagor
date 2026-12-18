import type {
  DataListContract,
  DataListItemContract,
  DataListItemRootContract,
  DataListPresetItem as BaseDataListPresetItem,
  DataListRootContract,
} from "@pisagor/contracts";
import { dataListItemRecipe, dataListRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "DataList",
  recipe: dataListItemRecipe,
});
// #endregion

// #region Types
interface DataListPresetItem extends Omit<
  BaseDataListPresetItem,
  "label" | "value"
> {
  label: VNodeChild;
  value: VNodeChild;
}

interface DataListRootProps {
  /**
   * The orientation of the data list.
   *
   * @defaultValue "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  class?: unknown;
}

export interface DataListItemProps
  extends DataListItemRootContract, DataListItemContract {
  class?: unknown;
  value?: VNodeChild;
}
const Root = defineComponent({
  inheritAttrs: false,
  name: "DataList.Root",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    orientation: {
      default: "horizontal",
      type: String as PropType<DataListRootProps["orientation"]>,
    },
    recipe: {
      default: dataListRecipe,
      type: Function as PropType<typeof dataListRecipe>,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        "dl",
        {
          ...attrs,
          class: props.recipe({ class: props.class }),
          "data-orientation": props.orientation,
          "data-part": "root",
          "data-scope": "data-list",
        },
        slots.default?.(),
      );
  },
});

const ItemRoot = withProvider("div", {
  name: "Item",
  slot: "item",
});

const ItemLabel = withContext("dt", {
  name: "ItemLabel",
  slot: "itemLabel",
});

const ItemValue = withContext("dd", {
  name: "ItemValue",
  slot: "itemValue",
});

const Item = defineComponent({
  inheritAttrs: false,
  name: "DataList.Item",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    classNames: {
      default: undefined,
      type: Object as PropType<DataListItemProps["classNames"]>,
    },
    value: {
      default: undefined,
      type: [String, Number, Boolean, Object, Array] as PropType<VNodeChild>,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const label = slots.default?.();

      return h(ItemRoot, { ...attrs, class: props.class }, () => [
        label !== undefined
          ? h(ItemLabel, { class: props.classNames?.itemLabel }, () => label)
          : null,
        props.value !== undefined
          ? h(
              ItemValue,
              { class: props.classNames?.itemValue },
              () => props.value,
            )
          : null,
      ]);
    };
  },
});

export interface DataListProps
  extends
    Omit<DataListRootProps, "children">,
    DataListRootContract,
    DataListContract {
  items?: DataListPresetItem[];
}

export const DataListShorthand = defineComponent({
  inheritAttrs: false,
  name: "DataList",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    items: {
      default: undefined,
      type: Array as PropType<DataListPresetItem[]>,
    },
    orientation: {
      default: "horizontal",
      type: String as PropType<DataListRootProps["orientation"]>,
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(
        Root,
        {
          ...attrs,
          class: props.class,
          orientation: props.orientation,
        },
        () =>
          props.items?.map((item, index) =>
            h(Item, { key: index, value: item.value }, () => item.label),
          ),
      );
  },
});
// #endregion

export const DataList = Object.assign(DataListShorthand, {
  Item,
  Root,
});

import type {
  DataListContract,
  DataListPresetItem as BaseDataListPresetItem,
} from "@pisagor/contracts";
import { dataListItemRecipe, dataListRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { For, Show, splitProps } from "solid-js";
import { createSlotContext } from "../internal";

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
  label: JSX.Element;
  value: JSX.Element;
}

export interface DataListRootProps extends ComponentProps<"dl"> {
  orientation?: "horizontal" | "vertical";

  /**
   * Style recipe override.
   *
   * @defaultValue dataListRecipe
   */
  recipe?: typeof dataListRecipe;
}

type DataListItemRootProps = ComponentProps<"div">;

export interface DataListItemProps extends Omit<
  DataListItemRootProps,
  "value"
> {
  value?: JSX.Element;
}
export function Root(props: DataListRootProps): JSX.Element {
  const [local, rest] = splitProps(props, ["orientation", "recipe", "class"]);

  return (
    <dl
      {...rest}
      class={(local.recipe ?? dataListRecipe)({ class: local.class })}
      data-orientation={local.orientation ?? "horizontal"}
      data-data-list-root=""
    />
  );
}

const ItemRoot: Component<DataListItemRootProps> = withProvider<
  ComponentProps<"div">
>("div", {
  name: "Item",
  slot: "item",
});

const ItemLabel = withContext<ComponentProps<"dt">>("dt", {
  name: "ItemLabel",
  slot: "itemLabel",
});

const ItemValue = withContext<ComponentProps<"dd">>("dd", {
  name: "ItemValue",
  slot: "itemValue",
});

export function Item(props: DataListItemProps): JSX.Element {
  const [local, rest] = splitProps(props, ["value", "children", "classNames"]);

  return (
    <ItemRoot {...rest}>
      <Show when={local.children != null}>
        <ItemLabel class={local.classNames?.label}>{local.children}</ItemLabel>
      </Show>
      <Show when={local.value != null}>
        <ItemValue class={local.classNames?.value}>{local.value}</ItemValue>
      </Show>
    </ItemRoot>
  );
}
// #endregion

// #region Shorthand
export interface DataListProps
  extends Omit<DataListRootProps, "children" | "recipe">, DataListContract {
  items?: DataListPresetItem[];
}

export function DataListShorthand(props: DataListProps): JSX.Element {
  const [local, rest] = splitProps(props, ["items"]);

  return (
    <Root {...rest}>
      <For each={local.items}>
        {(item) => <Item value={item.value}>{item.label}</Item>}
      </For>
    </Root>
  );
}
// #endregion

export const DataList = Object.assign(DataListShorthand, {
  Item,
  Root,
});

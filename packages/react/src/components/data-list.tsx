import type {
  DataListContract,
  DataListPresetItem as BaseDataListPresetItem,
  DataListRootContract,
} from "@pisagor/contracts";
import { dataListItemRecipe, dataListRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "DataList",
  recipe: dataListItemRecipe,
});

export type DataListRootProps = ComponentProps<"dl"> &
  DataListRootContract & {
    orientation?: "horizontal" | "vertical";
  };

function Root({
  orientation = "horizontal",
  children,
  recipe = dataListRecipe,
  className,
  ...rest
}: DataListRootProps) {
  return (
    <dl
      {...rest}
      className={recipe({ className })}
      data-orientation={orientation}
      data-data-list-root=""
    >
      {children}
    </dl>
  );
}

const ItemRoot = withProvider("div", {
  slot: "item",
  name: "Item",
});

const ItemLabel = withContext("dt", {
  slot: "itemLabel",
  name: "ItemLabel",
});

const ItemValue = withContext("dd", {
  slot: "itemValue",
  name: "ItemValue",
});

function Item({
  value,
  children,
  className,
  ...rest
}: ComponentProps<typeof ItemRoot> & {
  value?: ReactNode;
}) {
  return (
    <ItemRoot {...rest} className={className}>
      {children != null && <ItemLabel>{children}</ItemLabel>}
      {value != null && <ItemValue>{value}</ItemValue>}
    </ItemRoot>
  );
}
// #endregion

interface PresetItem extends Omit<BaseDataListPresetItem, "label" | "value"> {
  label: ReactNode;
  value: ReactNode;
}

// #region Shorthand
export interface DataListProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "classNames">,
    DataListContract {
  items?: PresetItem[];

  /**
   * Style recipe override.
   *
   * @defaultValue dataListRecipe
   */
  recipe?: typeof dataListRecipe;
}

function DataListShorthand({ items, ...rest }: DataListProps) {
  return (
    <Root {...rest}>
      {items?.map((item, index) => (
        <Item
          key={typeof item.label === "string" ? item.label : `item-${index}`}
          value={item.value}
        >
          {item.label}
        </Item>
      ))}
    </Root>
  );
}

Root.displayName = "DataList.Root";
Item.displayName = "DataList.Item";
// #endregion

export const DataList = Object.assign(DataListShorthand, {
  Item,
  Root,
});

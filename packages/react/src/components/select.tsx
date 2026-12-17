import { Portal } from "@ark-ui/react/portal";
import { Select as ArkSelect } from "@ark-ui/react/select";
import { createListCollection } from "@ark-ui/react/collection";
import type { CollectionItem } from "@ark-ui/react/collection";
import type {
  SelectIndicatorProps,
  SelectItemGroupProps,
  SelectPositionerProps,
  SelectRootProps as SelectRootPrimitiveProps,
} from "@ark-ui/react/select";
import { CaretUpDownIcon, CheckIcon, XIcon } from "@phosphor-icons/react";
import type {
  SelectContract,
  SelectPresetItem as BaseSelectPresetItem,
  SelectRootContract,
} from "@pisagor/contracts";
import { selectRecipe } from "@pisagor/recipes";
import type { FunctionComponent } from "react";
import { createSlotContext } from "../internal";
import { useLocale } from "./provider/context";
import { Separator } from "./separator";

// #region Context
const { withContext, withProvider, useSlots } = createSlotContext({
  name: "Select",
  recipe: selectRecipe,
});
// #endregion

// #region Types
interface SelectPresetItem extends Omit<BaseSelectPresetItem, "label"> {
  label: string;
}

export type SelectRootProps<T extends CollectionItem = CollectionItem> = Omit<
  SelectRootPrimitiveProps<T>,
  "onValueChange"
> &
  SelectRootContract & {
    onValueChange?: (value: string | string[]) => void;
  };

export interface SelectProps
  extends
    Omit<SelectRootProps, "children" | "collection">,
    Omit<SelectContract, "items" | "placeholder"> {
  /**
   * Whether to show a clear button when a value is selected.
   *
   * @defaultValue false
   */
  clearable?: boolean;
  items?: Array<SelectPresetItem | string>;
  placeholder?: string;
}

// #endregion

// #region Anatomy
const SelectContext = ArkSelect.Context;

const RootBase = withProvider(ArkSelect.Root, "root") as FunctionComponent<
  SelectRootPrimitiveProps<CollectionItem> & SelectRootContract
>;

function Root<T extends CollectionItem = CollectionItem>({
  children,
  onValueChange,
  ...rest
}: SelectRootProps<T>) {
  return (
    <RootBase
      {...rest}
      onValueChange={
        onValueChange ? (details) => onValueChange(details.value) : undefined
      }
    >
      {children}

      <ArkSelect.HiddenSelect />
    </RootBase>
  );
}

const Control = withContext(ArkSelect.Control, "control");

const Trigger = withContext(ArkSelect.Trigger, "trigger");

function Indicator({ children, className, ...rest }: SelectIndicatorProps) {
  const slots = useSlots();

  return (
    <div className={slots.triggerActions()}>
      <ArkSelect.Indicator {...rest} className={className}>
        {children}
      </ArkSelect.Indicator>
    </div>
  );
}

const SeparatorPart = withContext(Separator, {
  slot: "separator",
  defaultProps: { "data-scope": "select" },
});

const ValueText = withContext(ArkSelect.ValueText, "valueText");

function Positioner(props: SelectPositionerProps) {
  return <ArkSelect.Positioner {...props} />;
}

const Content = withContext(ArkSelect.Content, "content");

function ItemGroup(props: SelectItemGroupProps) {
  return <ArkSelect.ItemGroup {...props} />;
}

const ItemGroupLabel = withContext(ArkSelect.ItemGroupLabel, "itemGroupLabel");

const Item = withContext(ArkSelect.Item, "item");

const ItemText = withContext(ArkSelect.ItemText, "itemText");

const ItemIndicator = withContext(ArkSelect.ItemIndicator, "itemIndicator");

const ClearTrigger = withContext(ArkSelect.ClearTrigger, "clearTrigger");

const Empty = withContext("div", {
  slot: "empty",
  defaultProps: { role: "presentation" },
});
// #endregion

// #region Shorthand
function SelectShorthand({
  clearable = false,
  items = [],
  placeholder,
  ...rest
}: SelectProps) {
  const { m } = useLocale();
  const normalized = items.map((item) =>
    typeof item === "string" ? { label: item, value: item } : item,
  );
  const collection = createListCollection({ items: normalized });

  return (
    <Root {...rest} collection={collection}>
      <Control>
        <Trigger data-clearable={clearable || undefined}>
          <ValueText placeholder={placeholder} />
          <Indicator>
            <CaretUpDownIcon />
          </Indicator>
        </Trigger>
        {clearable ? (
          <ClearTrigger aria-label={m("select.clear")}>
            <XIcon />
          </ClearTrigger>
        ) : null}
      </Control>

      <Portal>
        <Positioner>
          <Content>
            {normalized.map((item) => (
              <Item item={item} key={item.value}>
                <ItemText>{item.label}</ItemText>
                <ItemIndicator>
                  <CheckIcon />
                </ItemIndicator>
              </Item>
            ))}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

// #region Display Names
Root.displayName = "Select.Root";
Indicator.displayName = "Select.Indicator";
Positioner.displayName = "Select.Positioner";
ItemGroup.displayName = "Select.ItemGroup";
// #endregion

export type {
  SelectClearTriggerProps,
  SelectContentProps,
  SelectControlProps,
  SelectIndicatorProps,
  SelectItemGroupLabelProps,
  SelectItemGroupProps,
  SelectItemIndicatorProps,
  SelectItemProps,
  SelectItemTextProps,
  SelectPositionerProps,
  SelectTriggerProps,
  SelectValueTextProps,
} from "@ark-ui/react/select";

export const Select = Object.assign(SelectShorthand, {
  ClearTrigger,
  Content,
  Context: SelectContext,
  Control,
  Empty,
  Indicator,
  Item,
  ItemGroup,
  ItemGroupLabel,
  ItemIndicator,
  ItemText,
  Positioner,
  Root,
  Separator: SeparatorPart,
  Trigger,
  ValueText,
});

import {
  Combobox as ArkCombobox,
  useComboboxContext,
} from "@ark-ui/react/combobox";
import { Portal } from "@ark-ui/react/portal";
import { createListCollection } from "@ark-ui/react/collection";
import type { CollectionItem } from "@ark-ui/react/collection";
import type { ComboboxRootProps as ComboboxRootPrimitiveProps } from "@ark-ui/react/combobox";
import { CaretUpDownIcon, CheckIcon, XIcon } from "@phosphor-icons/react";
import type {
  ComboboxContract,
  ComboboxPresetItem as BaseComboboxPresetItem,
  ComboboxRootContract,
} from "@pisagor/contracts";
import { comboboxRecipe } from "@pisagor/recipes";
import type { FunctionComponent } from "react";
import { type FormControlVariant, createSlotContext } from "../internal";
import { Button } from "./button";
import { InputGroup } from "./input-group";
import { useLocale } from "./provider/context";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Combobox",
  recipe: comboboxRecipe,
});
// #endregion

// #region Types
interface ComboboxPresetItem extends Omit<BaseComboboxPresetItem, "label"> {
  label: string;
}

export type ComboboxRootProps<T extends CollectionItem = CollectionItem> =
  ComboboxRootPrimitiveProps<T> & ComboboxRootContract;

export interface ComboboxProps
  extends
    Omit<ComboboxRootProps, "children" | "collection" | "onValueChange">,
    Omit<ComboboxContract, "items" | "placeholder"> {
  /**
   * Whether to show a clear button when the input has a value.
   *
   * @defaultValue false
   */
  clearable?: boolean;
  /** Input id forwarded to the shorthand field. */
  id?: string;
  items?: Array<ComboboxPresetItem | string>;
  /** Placeholder for the shorthand field. */
  placeholder?: string;
  /**
   * Whether to show the toggle trigger.
   *
   * @defaultValue true
   */
  showTrigger?: boolean;
  /** Input size. Defaults to `md`. */
  size?: "sm" | "md" | "lg";
  /** Visual shell variant. Defaults to `primary`. */
  variant?: FormControlVariant;
  onValueChange?: (value: string[]) => void;
}
// #endregion

// #region Anatomy
const Root = withProvider(
  ArkCombobox.Root,
  "root",
) as FunctionComponent<ComboboxRootProps>;

const Control = withContext(ArkCombobox.Control, "control");

const Input = withContext(ArkCombobox.Input, "input");

const Trigger = withContext(ArkCombobox.Trigger, "trigger");

const ClearTrigger = withContext(ArkCombobox.ClearTrigger, "clearTrigger");

const Positioner = withContext(ArkCombobox.Positioner, "positioner");

const Content = withContext(ArkCombobox.Content, "content");

const ItemGroup = withContext(ArkCombobox.ItemGroup, "itemGroup");

const ItemGroupLabel = withContext(
  ArkCombobox.ItemGroupLabel,
  "itemGroupLabel",
);

const Item = withContext(ArkCombobox.Item, "item");

const ItemIndicator = withContext(ArkCombobox.ItemIndicator, "itemIndicator");

const Empty = withContext(ArkCombobox.Empty, "empty");

const List = withContext(ArkCombobox.List, "list");
// #endregion

// #region Shorthand
function ComboboxClearButton() {
  const { m } = useLocale();
  const { inputValue } = useComboboxContext();

  if (!inputValue) {
    return null;
  }

  return (
    <ClearTrigger
      render={
        <InputGroup.Button
          aria-label={m("combobox.clear")}
          size="icon-xs"
          variant="ghost"
        >
          <XIcon aria-hidden />
        </InputGroup.Button>
      }
    />
  );
}

function ComboboxShorthand({
  clearable = false,
  showTrigger = true,
  items = [],
  id,
  placeholder,
  size = "md",
  variant,
  className,
  classNames,
  onValueChange,
  ...rest
}: ComboboxProps) {
  const { m } = useLocale();
  const normalized = items.map((item) =>
    typeof item === "string" ? { label: item, value: item } : item,
  );
  const collection = createListCollection({ items: normalized });

  return (
    <Root
      {...rest}
      collection={collection}
      onValueChange={
        onValueChange ? (details) => onValueChange(details.value) : undefined
      }
      openOnClick
    >
      <Control>
        <InputGroup className={className} size={size} variant={variant}>
          <Input
            render={<InputGroup.Input id={id} placeholder={placeholder} />}
          />
          <InputGroup.Addon align="inline-end">
            {showTrigger ? (
              <InputGroup.Button
                className={classNames?.triggerHidden}
                size="icon-xs"
                variant="ghost"
                render={
                  <Trigger>
                    <Button
                      aria-label={m("combobox.toggle")}
                      className={classNames?.triggerButton}
                      variant="ghost"
                    >
                      <CaretUpDownIcon aria-hidden />
                    </Button>
                  </Trigger>
                }
              />
            ) : null}
            {clearable ? <ComboboxClearButton /> : null}
          </InputGroup.Addon>
        </InputGroup>
      </Control>
      <Portal>
        <Positioner>
          <Content className={classNames?.content}>
            <List className={classNames?.list}>
              {normalized.map((item) => (
                <Item
                  className={classNames?.item}
                  item={item}
                  key={item.value}
                  persistFocus
                >
                  {item.label}
                  <ItemIndicator className={classNames?.itemIndicator}>
                    <CheckIcon />
                  </ItemIndicator>
                </Item>
              ))}
            </List>
            <Empty className={classNames?.empty}>{m("combobox.empty")}</Empty>
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

export type {
  ComboboxClearTriggerProps,
  ComboboxContentProps,
  ComboboxControlProps,
  ComboboxEmptyProps,
  ComboboxInputProps,
  ComboboxItemGroupLabelProps,
  ComboboxItemGroupProps,
  ComboboxItemIndicatorProps,
  ComboboxItemProps,
  ComboboxListProps,
  ComboboxPositionerProps,
  ComboboxTriggerProps,
} from "@ark-ui/react/combobox";

export const Combobox = Object.assign(ComboboxShorthand, {
  ClearTrigger,
  Content,
  Context: ArkCombobox.Context,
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

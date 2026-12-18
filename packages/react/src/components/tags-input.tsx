import { TagsInput as ArkTagsInput } from "@ark-ui/react/tags-input";
import { XIcon } from "@phosphor-icons/react";
import type {
  TagsInputItemRootContract,
  TagsInputRootContract,
} from "@pisagor/contracts";
import { tagsInputItemRecipe, tagsInputRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";
import { InputGroup } from "./input-group";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "TagsInput",
  recipe: tagsInputRecipe,
});

const { withContext: withItemContext, withProvider: withItemProvider } =
  createSlotContext({
    name: "TagsInput",
    recipe: tagsInputItemRecipe,
  });

export const TagsInputContext = ArkTagsInput.Context;

const RootBase = withProvider(ArkTagsInput.Root, "root");

/** Root; renders the hidden form input and exposes `data-size`. */
function Root({
  children,
  editable = false,
  onValueChange,
  size = "md",
  tabIndex,
  ...rest
}: Omit<ComponentProps<typeof RootBase>, "onValueChange"> &
  TagsInputRootContract & {
    /** Called with the tag list when it changes. */
    onValueChange?: (value: string[]) => void;
  }) {
  return (
    <RootBase
      {...rest}
      data-size={size}
      editable={editable}
      onValueChange={
        onValueChange ? (details) => onValueChange(details.value) : undefined
      }
    >
      {children}

      <ArkTagsInput.HiddenInput tabIndex={tabIndex} />
    </RootBase>
  );
}

const RootProviderBase = withProvider(ArkTagsInput.RootProvider, {
  slot: "rootProvider",
  name: "RootProvider",
});

/** Root for an external `useTagsInput` instance. */
function RootProvider({
  children,
  size = "md",
  ...rest
}: ComponentProps<typeof RootProviderBase> & TagsInputRootContract) {
  return (
    <RootProviderBase {...rest} data-size={size}>
      {children}

      <ArkTagsInput.HiddenInput />
    </RootProviderBase>
  );
}

const Label = withContext(ArkTagsInput.Label, "label");

const Control = withContext(ArkTagsInput.Control, "control");

const Input = withContext(ArkTagsInput.Input, "input");

const ClearTriggerBase = withContext(ArkTagsInput.ClearTrigger, "clearTrigger");

/** Clear-all trigger with a localized default `aria-label`. */
function ClearTrigger(props: ArkTagsInput.ClearTriggerProps) {
  const { m } = useLocale();

  return (
    <ClearTriggerBase aria-label={m("tagsInput.clearAllTags")} {...props} />
  );
}

const Item = withItemProvider(ArkTagsInput.Item, {
  slot: "item",
  name: "Item",
});

const ItemPreview = withItemContext(ArkTagsInput.ItemPreview, {
  slot: "itemPreview",
  name: "ItemPreview",
});

const ItemText = withItemContext(ArkTagsInput.ItemText, {
  slot: "itemText",
  name: "ItemText",
});

const ItemDeleteTriggerBase = withItemContext(ArkTagsInput.ItemDeleteTrigger, {
  slot: "itemDeleteTrigger",
  name: "ItemDeleteTrigger",
});

/** Delete trigger with a localized default `aria-label`. */
function ItemDeleteTrigger(props: ArkTagsInput.ItemDeleteTriggerProps) {
  const { m } = useLocale();

  return (
    <ItemDeleteTriggerBase aria-label={m("tagsInput.removeTag")} {...props} />
  );
}

const ItemInput = withItemContext(ArkTagsInput.ItemInput, {
  slot: "itemInput",
  name: "ItemInput",
});
// #endregion

export type TagsInputItemProps = Omit<ArkTagsInput.ItemProps, "size"> &
  Omit<TagsInputItemRootContract, "size" | "variant">;

// #region Shorthand
export interface TagsInputProps
  extends Omit<ComponentProps<typeof Root>, "children">, TagsInputRootContract {
  /**
   * Whether to show the clear-all button when there are tags.
   *
   * @defaultValue false
   */
  clearable?: boolean;
  /** Input placeholder. */
  placeholder?: string;
}

function TagsInputShorthand({
  clearable = false,
  placeholder,
  size = "md",
  variant,
  ...rest
}: TagsInputProps) {
  return (
    <Root {...rest} size={size}>
      <Control
        render={
          <InputGroup size={size} variant={variant}>
            <ArkTagsInput.Context>
              {(api) => (
                <>
                  {api.value.map((value, index) => (
                    <Item index={index} key={value} value={value}>
                      <ItemPreview>
                        <ItemText>{value}</ItemText>
                        <ItemDeleteTrigger
                          render={
                            <InputGroup.Button size="icon-xs" variant="ghost">
                              <XIcon aria-hidden />
                            </InputGroup.Button>
                          }
                        />
                      </ItemPreview>
                      <ItemInput render={<InputGroup.Input />} />
                    </Item>
                  ))}

                  <Input
                    render={<InputGroup.Input placeholder={placeholder} />}
                  />

                  {clearable && api.value.length > 0 && (
                    <ClearTrigger
                      render={
                        <InputGroup.Button size="icon-xs" variant="ghost">
                          <XIcon aria-hidden />
                        </InputGroup.Button>
                      }
                    />
                  )}
                </>
              )}
            </ArkTagsInput.Context>
          </InputGroup>
        }
      />
    </Root>
  );
}
// #endregion

export const TagsInput = Object.assign(TagsInputShorthand, {
  ClearTrigger,
  Context: TagsInputContext,
  Control,
  Input,
  Item,
  ItemDeleteTrigger,
  ItemInput,
  ItemPreview,
  ItemText,
  Label,
  Root,
  RootProvider,
});

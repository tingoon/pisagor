import { Accordion as AccordionPrimitive } from "@ark-ui/solid";
import type {
  AccordionItemContentProps,
  AccordionItemIndicatorProps,
  AccordionItemProps as AccordionItemPrimitiveProps,
  AccordionItemTriggerProps,
  AccordionRootProps as AccordionRootPrimitiveProps,
} from "@ark-ui/solid";
import type {
  AccordionItemRootContract,
  AccordionPresetItem as BaseAccordionPresetItem,
  AccordionContract,
} from "@pisagor/contracts";
import { accordionItemRecipe, accordionRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { For, splitProps } from "solid-js";
import { CaretDownIcon, createSlotContext } from "../internal";

// #region Anatomy
const { withProvider: withAccordionProvider } = createSlotContext({
  name: "Accordion",
  recipe: accordionRecipe,
});

const { withContext, withProvider: withItemProvider } = createSlotContext({
  name: "Accordion",
  recipe: accordionItemRecipe,
});
// #endregion

// #region Types
export type AccordionRootProps = AccordionRootPrimitiveProps;

export type AccordionItemProps = AccordionItemPrimitiveProps &
  AccordionItemRootContract;

export type AccordionItemBodyProps = ComponentProps<"div">;

interface AccordionPresetItem extends Omit<
  BaseAccordionPresetItem,
  "title" | "content"
> {
  title: JSX.Element;
  content: JSX.Element;
}
const Root = withAccordionProvider<AccordionRootProps>(
  AccordionPrimitive.Root,
  {
    defaultProps: { collapsible: true },
    name: "Root",
    slot: "root",
  },
);

const Item = withItemProvider<AccordionItemProps>(AccordionPrimitive.Item, {
  name: "Item",
  slot: "item",
}) as Component<AccordionItemProps>;

const ItemTrigger = withContext<AccordionItemTriggerProps>(
  AccordionPrimitive.ItemTrigger,
  { name: "ItemTrigger" },
);

const ItemIndicator = withContext<AccordionItemIndicatorProps>(
  AccordionPrimitive.ItemIndicator,
  {
    defaultProps: { children: <CaretDownIcon /> },
    name: "ItemIndicator",
  },
);

const ItemContent = withContext<AccordionItemContentProps>(
  AccordionPrimitive.ItemContent,
  { name: "ItemContent" },
);

const ItemBody = withContext<AccordionItemBodyProps>("div", {
  name: "ItemBody",
});
// #endregion

// #region Shorthand
export interface AccordionProps
  extends
    Omit<AccordionRootProps, "children">,
    Omit<AccordionContract, "items"> {
  items?: AccordionPresetItem[];
}

export function AccordionShorthand(props: AccordionProps): JSX.Element {
  const [local, rest] = splitProps(props, ["items", "size"]);

  return (
    <Root {...rest}>
      <For each={local.items}>
        {(item) => (
          <Item disabled={item.disabled} size={local.size} value={item.value}>
            <ItemTrigger>
              {item.title}

              <ItemIndicator />
            </ItemTrigger>

            <ItemContent>
              <ItemBody>{item.content}</ItemBody>
            </ItemContent>
          </Item>
        )}
      </For>
    </Root>
  );
}
// #endregion

export type {
  AccordionItemContentProps,
  AccordionItemIndicatorProps,
  AccordionItemTriggerProps,
} from "@ark-ui/solid";

export const Accordion = Object.assign(AccordionShorthand, {
  Item,
  ItemBody,
  ItemContent,
  ItemIndicator,
  ItemTrigger,
  Root,
});

import { Accordion as ArkAccordion } from "@ark-ui/react/accordion";
import type {
  AccordionItemProps as AccordionItemPrimitiveProps,
  AccordionRootProps as AccordionRootPrimitiveProps,
} from "@ark-ui/react/accordion";
import { CaretDownIcon } from "@phosphor-icons/react";
import type {
  AccordionItemRootContract,
  AccordionItemContract,
  AccordionPresetItem as BaseAccordionPresetItem,
  AccordionRootContract,
  AccordionContract,
} from "@pisagor/contracts";
import { accordionItemRecipe, accordionRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../internal";

// #region Context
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
export type AccordionRootProps = AccordionRootPrimitiveProps &
  AccordionRootContract;

export type AccordionItemProps = AccordionItemPrimitiveProps &
  AccordionItemRootContract &
  AccordionItemContract;

export type AccordionItemBodyProps = ComponentProps<"div">;

interface AccordionPresetItem extends Omit<
  BaseAccordionPresetItem,
  "title" | "content"
> {
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps
  extends Omit<AccordionRootProps, "children">, AccordionContract {
  items?: AccordionPresetItem[];
}
// #endregion

// #region Anatomy
const Root = withAccordionProvider(ArkAccordion.Root, {
  slot: "root",
  defaultProps: { collapsible: true },
});

const Item = withItemProvider(ArkAccordion.Item, {
  slot: "root",
  name: "Item",
});

const ItemTrigger = withContext(ArkAccordion.ItemTrigger, "itemTrigger");

const ItemIndicator = withContext(ArkAccordion.ItemIndicator, "itemIndicator");

const ItemContent = withContext(ArkAccordion.ItemContent, "itemContent");

const ItemBody = withContext("div", "itemBody");
// #endregion

// #region Shorthand
export function AccordionShorthand({ items, size, ...rest }: AccordionProps) {
  return (
    <Root {...rest}>
      {items?.map((item) => (
        <Item
          disabled={item.disabled}
          key={item.value}
          size={size}
          value={item.value}
        >
          <ItemTrigger>
            {item.title}

            <ItemIndicator>
              <CaretDownIcon />
            </ItemIndicator>
          </ItemTrigger>

          <ItemContent>
            <ItemBody>{item.content}</ItemBody>
          </ItemContent>
        </Item>
      ))}
    </Root>
  );
}
// #endregion

export type {
  AccordionItemContentProps,
  AccordionItemIndicatorProps,
  AccordionItemTriggerProps,
} from "@ark-ui/react/accordion";

export const Accordion = Object.assign(AccordionShorthand, {
  Item,
  ItemBody,
  ItemContent,
  ItemIndicator,
  ItemTrigger,
  Root,
});

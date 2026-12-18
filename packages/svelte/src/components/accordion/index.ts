import AccordionShorthand from "./accordion.svelte";
import Item from "./accordion-item.svelte";
import ItemBody from "./accordion-item-body.svelte";
import ItemContent from "./accordion-item-content.svelte";
import ItemIndicator from "./accordion-item-indicator.svelte";
import ItemTrigger from "./accordion-item-trigger.svelte";
import Root from "./accordion-root.svelte";

export const Accordion = Object.assign(AccordionShorthand, {
  Item,
  ItemBody,
  ItemContent,
  ItemIndicator,
  ItemTrigger,
  Root,
});

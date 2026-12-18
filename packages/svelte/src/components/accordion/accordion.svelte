<script lang="ts">
  import type { AccordionRootProps } from "@ark-ui/svelte";
  import type {
    AccordionPresetItem as BaseAccordionPresetItem,
    AccordionRootContract,
    AccordionContract,
  } from "@pisagor/contracts";
  import AccordionItem from "./accordion-item.svelte";
  import AccordionItemBody from "./accordion-item-body.svelte";
  import AccordionItemContent from "./accordion-item-content.svelte";
  import AccordionItemIndicator from "./accordion-item-indicator.svelte";
  import AccordionItemTrigger from "./accordion-item-trigger.svelte";
  import AccordionRoot from "./accordion-root.svelte";

  type AccordionPresetItem = Omit<
    BaseAccordionPresetItem,
    "content" | "title"
  > & {
    content: string;
    title: string;
  };

  type Props = Omit<AccordionRootProps, "children"> &
    AccordionRootContract & {
      items?: AccordionPresetItem[];
      /** Size scale applied to every item. */
      size?: "sm" | "md" | "lg";
    } & AccordionContract;

  let { items, size, ...rest }: Props = $props();
</script>

<AccordionRoot {...rest}>
  {#each items ?? [] as item (item.value)}
    <AccordionItem disabled={item.disabled} {size} value={item.value}>
      <AccordionItemTrigger>
        {item.title}
        <AccordionItemIndicator />
      </AccordionItemTrigger>
      <AccordionItemContent>
        <AccordionItemBody>{item.content}</AccordionItemBody>
      </AccordionItemContent>
    </AccordionItem>
  {/each}
</AccordionRoot>

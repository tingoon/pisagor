<script lang="ts">
  import {
    Accordion as AccordionPrimitive,
    type AccordionItemProps as ArkAccordionItemProps,
  } from "@ark-ui/svelte";
  import type {
    AccordionItemContract,
    AccordionItemRootContract,
  } from "@pisagor/contracts";
  import { withItemProvider } from "./accordion.context";

  type Props = ArkAccordionItemProps &
    AccordionItemRootContract &
    AccordionItemContract;

  let { children, ...rest }: Props = $props();

  const root = withItemProvider(() => rest, { name: "Item", slot: "item" });
</script>

<AccordionPrimitive.Item {...root.props}>
  {@render children?.()}
</AccordionPrimitive.Item>

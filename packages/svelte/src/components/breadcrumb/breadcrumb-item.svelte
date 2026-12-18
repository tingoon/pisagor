<script lang="ts">
  import type {
    BreadcrumbItemContract,
    BreadcrumbItemRootContract,
  } from "@pisagor/contracts";
  import type { HTMLAttributes } from "svelte/elements";
  import { withBreadcrumbItemProvider } from "./breadcrumb.context";

  type Props = HTMLAttributes<HTMLLIElement> &
    BreadcrumbItemContract &
    BreadcrumbItemRootContract;

  let { children, ...rest }: Props = $props();

  const item = withBreadcrumbItemProvider(() => rest, {
    name: "Item",
    slot: "item",
  });
</script>

<li {...item.props}>{@render children?.()}</li>

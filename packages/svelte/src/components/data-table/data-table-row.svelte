<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { Table } from "../table";
  import { useDataTableRowContext } from "./data-table.context";

  let { class: className, ...rest }: ComponentProps<typeof Table.Row> =
    $props();
  const { row } = useDataTableRowContext();
</script>

<Table.Row
  {...rest}
  aria-selected={row.getIsSelected()}
  class={className}
  data-data-table-row=""
  data-state={row.getIsSelected() ? "selected" : undefined}
/>

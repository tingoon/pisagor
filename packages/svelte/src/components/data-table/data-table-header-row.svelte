<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { Table } from "../table";

  let props: ComponentProps<typeof Table.Row> = $props();
</script>

<Table.Row {...props} data-data-table-header-row="" />

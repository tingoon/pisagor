import type {
  RowData,
  CellContext as TableCellContext,
  ColumnDef as TableColumnDef,
  HeaderContext as TableHeaderContext,
} from "@tanstack/svelte-table";
import {
  useDataTableContext,
  useDataTableHeaderGroupContext,
  useDataTableRowContext,
} from "./data-table.context";
import type { DataTableFeatures } from "./data-table.features";
import TableBody from "./data-table-body.svelte";
import TableCell from "./data-table-cell.svelte";
import TableEmpty from "./data-table-empty.svelte";
import TableFooter from "./data-table-footer.svelte";
import TableHead from "./data-table-head.svelte";
import TableHeader from "./data-table-header.svelte";
import TableHeaderRow from "./data-table-header-row.svelte";
import TableRoot from "./data-table-root.svelte";
import TableRow from "./data-table-row.svelte";
import TableRowProvider from "./data-table-row-provider.svelte";
import TableToolbar from "./data-table-toolbar.svelte";
export type {
  ColumnSizingState,
  ColumnVisibilityState as VisibilityState,
  PaginationState,
  RowSelectionState,
  SortingState,
} from "@tanstack/svelte-table";
export type { Column, Row, TableType } from "./data-table.context";
export type { DataTableFeatures } from "./data-table.features";
export { dataTableFeatures } from "./data-table.features";
export { renderDataTableCell } from "./render-cell";

export function useDataTable() {
  return useDataTableContext().table;
}
export function useDataTableHeaderGroup() {
  return useDataTableHeaderGroupContext().headerGroup;
}
export function useDataTableRow() {
  return useDataTableRowContext().row;
}

export type ColumnDef<TData extends RowData, TValue = unknown> = TableColumnDef<
  DataTableFeatures,
  TData,
  TValue
>;
export type CellContext<
  TData extends RowData,
  TValue = unknown,
> = TableCellContext<DataTableFeatures, TData, TValue>;
export type HeaderContext<
  TData extends RowData,
  TValue = unknown,
> = TableHeaderContext<DataTableFeatures, TData, TValue>;

export type DataTableProps = import("svelte").ComponentProps<
  typeof DataTableRoot
>;

export const DataTable = Object.assign(DataTableRoot, {
  Body: TableBody,
  Cell: TableCell,
  Empty: TableEmpty,
  Footer: TableFooter,
  Head: TableHead,
  Header: TableHeader,
  HeaderRow: TableHeaderRow,
  Row: TableHeaderRow,
  RowProvider: TableRowProvider,
  Toolbar: TableToolbar,
});

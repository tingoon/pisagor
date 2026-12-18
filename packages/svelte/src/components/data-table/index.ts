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
import Body from "./data-table-body.svelte";
import Cell from "./data-table-cell.svelte";
import Empty from "./data-table-empty.svelte";
import Footer from "./data-table-footer.svelte";
import Head from "./data-table-head.svelte";
import Header from "./data-table-header.svelte";
import HeaderRow from "./data-table-header-row.svelte";
import Root from "./data-table-root.svelte";
import Row from "./data-table-row.svelte";
import RowProvider from "./data-table-row-provider.svelte";
import Toolbar from "./data-table-toolbar.svelte";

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

export type DataTableProps = import("svelte").ComponentProps<typeof Root>;

export const DataTable = Object.assign(Root, {
  Body,
  Cell,
  Empty,
  Footer,
  Head,
  Header,
  HeaderRow,
  Row,
  RowProvider,
  Toolbar,
});

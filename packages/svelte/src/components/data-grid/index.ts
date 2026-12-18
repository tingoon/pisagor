import type {
  RowData,
  CellContext as TableCellContext,
  ColumnDef as TableColumnDef,
  HeaderContext as TableHeaderContext,
} from "@tanstack/svelte-table";
import {
  useDataGridContext,
  useDataGridHeaderGroupContext,
  useDataGridRowContext,
} from "./data-grid.context";
import type { DataGridFeatures } from "./data-grid.features";
import Body from "./data-grid-body.svelte";
import Cell from "./data-grid-cell.svelte";
import ColumnResizer from "./data-grid-column-resizer.svelte";
import Empty from "./data-grid-empty.svelte";
import Footer from "./data-grid-footer.svelte";
import Head from "./data-grid-head.svelte";
import Header from "./data-grid-header.svelte";
import HeaderRow from "./data-grid-header-row.svelte";
import Root from "./data-grid-root.svelte";
import Row from "./data-grid-row.svelte";
import RowProvider from "./data-grid-row-provider.svelte";
import Toolbar from "./data-grid-toolbar.svelte";
import VirtualBody from "./data-grid-virtual-body.svelte";

export type {
  ColumnSizingState,
  ColumnVisibilityState as VisibilityState,
  PaginationState,
  RowSelectionState,
  SortingState,
} from "@tanstack/svelte-table";
export type { Column, Row, TableType } from "./data-grid.context";
export type { DataGridFeatures } from "./data-grid.features";
export { dataGridFeatures } from "./data-grid.features";
export { renderDataGridCell } from "./render-cell";

export function useDataGrid() {
  return useDataGridContext().table;
}
export function useDataGridHeaderGroup() {
  return useDataGridHeaderGroupContext().headerGroup;
}
export function useDataGridRow() {
  return useDataGridRowContext().row;
}

export type ColumnDef<TData extends RowData, TValue = unknown> = TableColumnDef<
  DataGridFeatures,
  TData,
  TValue
>;
export type CellContext<
  TData extends RowData,
  TValue = unknown,
> = TableCellContext<DataGridFeatures, TData, TValue>;
export type HeaderContext<
  TData extends RowData,
  TValue = unknown,
> = TableHeaderContext<DataGridFeatures, TData, TValue>;

export type DataGridProps = import("svelte").ComponentProps<typeof Root>;

export const DataGrid = Object.assign(Root, {
  Body,
  Cell,
  ColumnResizer,
  Empty,
  Footer,
  Head,
  Header,
  HeaderRow,
  Row,
  RowProvider,
  Toolbar,
  VirtualBody,
});

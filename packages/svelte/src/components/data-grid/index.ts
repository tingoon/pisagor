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
import GridBody from "./data-grid-body.svelte";
import GridCell from "./data-grid-cell.svelte";
import GridColumnResizer from "./data-grid-column-resizer.svelte";
import GridEmpty from "./data-grid-empty.svelte";
import GridFooter from "./data-grid-footer.svelte";
import GridHead from "./data-grid-head.svelte";
import GridHeader from "./data-grid-header.svelte";
import GridHeaderRow from "./data-grid-header-row.svelte";
import GridRoot from "./data-grid-root.svelte";
import GridRow from "./data-grid-row.svelte";
import GridRowProvider from "./data-grid-row-provider.svelte";
import GridToolbar from "./data-grid-toolbar.svelte";
import GridVirtualBody from "./data-grid-virtual-body.svelte";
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

export type DataGridProps = import("svelte").ComponentProps<
  typeof DataGridRoot
>;

export const DataGrid = Object.assign(DataGridRoot, {
  Body: GridBody,
  Cell: GridCell,
  ColumnResizer: GridColumnResizer,
  Empty: GridEmpty,
  Footer: GridFooter,
  Head: GridHead,
  Header: GridHeader,
  HeaderRow: GridHeaderRow,
  Row: GridHeaderRow,
  RowProvider: GridRowProvider,
  Toolbar: GridToolbar,
  VirtualBody: GridVirtualBody,
});

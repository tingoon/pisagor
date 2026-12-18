import type {
  RowData,
  CellContext as TableCellContext,
  ColumnDef as TableColumnDef,
  HeaderContext as TableHeaderContext,
} from "@tanstack/vue-table";
import {
  Body,
  Cell,
  ColumnResizer,
  Empty,
  Footer,
  Head,
  Header,
  HeaderRow,
  Root,
  Row,
  RowProvider,
  Toolbar,
  VirtualBody,
  renderDataGridCell,
  useDataGrid,
  useDataGridHeaderGroup,
  useDataGridRow,
} from "./data-grid";
import type { DataGridFeatures } from "./data-grid.features";

export type {
  ColumnSizingState,
  ColumnVisibilityState as VisibilityState,
  PaginationState,
  RowSelectionState,
  SortingState,
} from "@tanstack/vue-table";
export type {
  DataGridProps,
  TableCell as Cell,
  TableColumn as Column,
  TableRow as Row,
  TableType,
} from "./data-grid";
export type { DataGridFeatures } from "./data-grid.features";
export { dataGridFeatures } from "./data-grid.features";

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

export {
  renderDataGridCell,
  useDataGrid,
  useDataGridHeaderGroup,
  useDataGridRow,
};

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

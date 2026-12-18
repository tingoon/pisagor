import type {
  RowData,
  CellContext as TableCellContext,
  ColumnDef as TableColumnDef,
  HeaderContext as TableHeaderContext,
} from "@tanstack/vue-table";
import {
  Body,
  Cell,
  Empty,
  Footer,
  Head,
  Header,
  HeaderRow,
  Root,
  Row,
  Toolbar,
  renderDataTableCell,
  useDataTable,
  useDataTableHeaderGroup,
  useDataTableRow,
} from "./data-table";
import type { DataTableFeatures } from "./data-table.features";

export type {
  ColumnVisibilityState as VisibilityState,
  PaginationState,
  RowSelectionState,
  SortingState,
} from "@tanstack/vue-table";
export type {
  DataTableProps,
  TableHeaderGroup as HeaderGroup,
  TableRow as Row,
  TableType,
} from "./data-table";
export type { DataTableFeatures } from "./data-table.features";
export { dataTableFeatures } from "./data-table.features";

export const DataTable = Object.assign(Root, {
  Body,
  Cell,
  Empty,
  Footer,
  Head,
  Header,
  HeaderRow,
  Row,
  Toolbar,
});

export {
  renderDataTableCell,
  useDataTable,
  useDataTableHeaderGroup,
  useDataTableRow,
};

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

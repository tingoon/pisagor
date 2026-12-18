import type {
  DataTableBodyContract,
  DataTableRootContract,
} from "@pisagor/contracts";
import { dataTableRecipe } from "@pisagor/recipes";
import type { RowData, TableOptions } from "@tanstack/react-table";
import { flexRender, useTable } from "@tanstack/react-table";
import {
  type ComponentProps,
  type ComponentPropsWithRef,
  type ReactNode,
  useMemo,
} from "react";
import { useLocale } from "../provider/context";
import { Table } from "../table";
import type {
  Cell,
  DataTableContextValue,
  DataTableHeaderGroupContextValue,
  DataTableRowContextValue,
} from "./data-table.context";
import {
  DataTableContext,
  DataTableHeaderGroupContext,
  DataTableRowContext,
  useDataTableContext,
  useDataTableHeaderGroupContext,
  useDataTableRowContext,
} from "./data-table.context";
import {
  type DataTableFeatures,
  dataTableFeatures,
} from "./data-table.features";

/** @typeParam TData - Row shape passed to `columns` and `data`. */
export type DataTableProps<TData extends RowData> = {
  children: ReactNode;
  className?: string;
  /**
   * TanStack Table features. Defaults to the DataTable feature preset.
   *
   * @defaultValue dataTableFeatures
   */
  features?: DataTableFeatures;
} & Omit<TableOptions<DataTableFeatures, TData>, "features"> &
  DataTableRootContract;

interface DataTableHeaderProps {
  children: ReactNode;
}

type DataTableHeaderRowProps = ComponentProps<typeof Table.Row>;

interface DataTableHeadProps extends ComponentProps<typeof Table.Head> {
  /**
   * Renders a single column header.
   *
   * @remarks
   *   When omitted, renders every visible header in the group.
   */
  columnId?: string;
}

interface DataTableBodyProps extends DataTableBodyContract {
  children: ReactNode;
  empty?: ReactNode;
}

type DataTableRowProps = ComponentProps<typeof Table.Row>;

interface DataTableCellProps extends ComponentProps<typeof Table.Cell> {
  /**
   * Renders a single column cell.
   *
   * @remarks
   *   When omitted, renders every visible cell in the row.
   */
  columnId?: string;
}

interface DataTableEmptyProps extends ComponentProps<typeof Table.Row> {
  colSpan?: number;
  children?: ReactNode;
}

// #region Hooks
/**
 * Returns the TanStack Table instance from the nearest DataTable context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The table instance for the current row model.
 */
export function useDataTable<TData extends RowData>() {
  return useDataTableContext<TData>().table;
}

/**
 * Returns the header group from the nearest DataTable.Header context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The active header group.
 */
export function useDataTableHeaderGroup<TData extends RowData>() {
  return useDataTableHeaderGroupContext<TData>().headerGroup;
}

/**
 * Returns the row from the nearest DataTable.Row context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The active table row.
 */
export function useDataTableRow<TData extends RowData>() {
  return useDataTableRowContext<TData>().row;
}

function Header<TData extends RowData>({ children }: DataTableHeaderProps) {
  const table = useDataTableContext<TData>().table;

  return (
    <>
      {table.getHeaderGroups().map((headerGroup) => (
        <DataTableHeaderGroupContext
          key={headerGroup.id}
          value={{ headerGroup } as DataTableHeaderGroupContextValue<RowData>}
        >
          {children}
        </DataTableHeaderGroupContext>
      ))}
    </>
  );
}

function HeaderRow(props: DataTableHeaderRowProps) {
  return <Table.Row {...props} data-data-table-header-row="" />;
}

function getAriaSort(column: {
  getCanSort: () => boolean;
  getIsSorted: () => false | "asc" | "desc";
}) {
  if (!column.getCanSort()) {
    return undefined;
  }
  const sorted = column.getIsSorted();

  return sorted === "asc"
    ? "ascending"
    : sorted === "desc"
      ? "descending"
      : "none";
}

function Head<TData extends RowData>({
  columnId,
  children,
  className,
  ...rest
}: DataTableHeadProps) {
  const { headerGroup } = useDataTableHeaderGroupContext<TData>();

  if (columnId) {
    const header = headerGroup.headers.find(
      (item) => item.column.id === columnId,
    );

    if (!header) {
      return null;
    }

    return (
      <Table.Head
        aria-sort={getAriaSort(header.column)}
        {...rest}
        className={className}
        data-data-table-head=""
      >
        {children ??
          flexRender(header.column.columnDef.header, header.getContext())}
      </Table.Head>
    );
  }

  return (
    <>
      {headerGroup.headers.map((header) => (
        <Table.Head
          aria-sort={getAriaSort(header.column)}
          {...rest}
          className={className}
          data-data-table-head=""
          key={header.id}
        >
          {flexRender(header.column.columnDef.header, header.getContext())}
        </Table.Head>
      ))}
    </>
  );
}

/**
 * Renders a table cell using the column definition's cell renderer.
 *
 * @typeParam TData - Row shape for the cell context.
 * @returns The rendered cell content, or null for placeholder cells.
 */
export function renderDataTableCell<TData extends RowData>(
  cell: Cell<DataTableFeatures, TData, unknown>,
) {
  if (cell.getIsPlaceholder()) {
    return null;
  }

  return flexRender(cell.column.columnDef.cell, cell.getContext());
}

function Body<TData extends RowData>({
  children,
  empty = null,
}: DataTableBodyProps) {
  const table = useDataTableContext<TData>().table;
  const rows = table.getRowModel().rows;

  if (rows.length === 0) {
    return empty;
  }

  return (
    <>
      {rows.map((row) => (
        <DataTableRowContext
          key={row.id}
          value={{ row } as DataTableRowContextValue<RowData>}
        >
          {children}
        </DataTableRowContext>
      ))}
    </>
  );
}

function Row<TData extends RowData>({ className, ...rest }: DataTableRowProps) {
  const row = useDataTableRowContext<TData>().row;

  return (
    <Table.Row
      {...rest}
      className={className}
      data-data-table-row=""
      data-selected={row.getIsSelected() || undefined}
      data-state={row.getIsSelected() ? "selected" : undefined}
    />
  );
}

function Cell<TData extends RowData>({
  columnId,
  children,
  ...rest
}: DataTableCellProps) {
  const row = useDataTableRowContext<TData>().row;

  if (columnId) {
    const cell = row
      .getVisibleCells()
      .find((item) => item.column.id === columnId);

    if (!cell) {
      return null;
    }

    return (
      <Table.Cell {...rest} data-data-table-cell="">
        {children ?? renderDataTableCell(cell)}
      </Table.Cell>
    );
  }

  return (
    <>
      {row.getVisibleCells().map((cell) => (
        <Table.Cell {...rest} data-data-table-cell="" key={cell.id}>
          {renderDataTableCell(cell)}
        </Table.Cell>
      ))}
    </>
  );
}

function Empty({
  children: childrenProp,
  colSpan,
  className,
  ...rest
}: DataTableEmptyProps) {
  const { m } = useLocale();
  const children = m("dataTable.empty", childrenProp);
  const { slots, table } = useDataTableContext();
  const span = colSpan ?? table.getAllColumns().length;

  return (
    <Table.Row {...rest} className={className} data-data-table-empty="">
      <Table.Cell className={slots.empty()} colSpan={span}>
        {children}
      </Table.Cell>
    </Table.Row>
  );
}

function Toolbar({ className, ...rest }: ComponentPropsWithRef<"div">) {
  const { slots } = useDataTableContext();

  return (
    <div
      {...rest}
      className={slots.toolbar({ className })}
      data-data-table-toolbar=""
    />
  );
}

function Footer({ className, ...rest }: ComponentPropsWithRef<"div">) {
  const { slots } = useDataTableContext();

  return (
    <div
      {...rest}
      className={slots.footer({ className })}
      data-data-table-footer=""
    />
  );
}

function Root<TData extends RowData>({
  children,
  recipe = dataTableRecipe,
  className,
  features = dataTableFeatures,
  ...rest
}: DataTableProps<TData>) {
  const table = useTable({
    ...rest,
    features,
  });
  const slots = recipe();

  const contextValue = useMemo(() => ({ slots, table }), [slots, table]);

  return (
    <DataTableContext value={contextValue as DataTableContextValue<RowData>}>
      <div className={slots.root({ className })} data-data-table-root="">
        {children}
      </div>
    </DataTableContext>
  );
}

export function DataTable<TData extends RowData>(props: DataTableProps<TData>) {
  return Root(props);
}

DataTable.Body = Body;

DataTable.Cell = Cell;

DataTable.Empty = Empty;

DataTable.Footer = Footer;

DataTable.Head = Head;

DataTable.Header = Header;

DataTable.HeaderRow = HeaderRow;

DataTable.Row = Row;

DataTable.Toolbar = Toolbar;
// #endregion

// #region Display Names
Header.displayName = "DataTable.Header";
HeaderRow.displayName = "DataTable.HeaderRow";
Head.displayName = "DataTable.Head";
Body.displayName = "DataTable.Body";
Row.displayName = "DataTable.Row";
Cell.displayName = "DataTable.Cell";
Empty.displayName = "DataTable.Empty";
Toolbar.displayName = "DataTable.Toolbar";
Footer.displayName = "DataTable.Footer";
DataTable.displayName = "DataTable";
// #endregion

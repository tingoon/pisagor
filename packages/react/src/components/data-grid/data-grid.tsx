import type {
  DataGridBodyContract,
  DataGridRootContract,
} from "@pisagor/contracts";
import { dataGridRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { RowData, TableOptions } from "@tanstack/react-table";
import { flexRender, useTable } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type {
  CSSProperties,
  ComponentProps,
  ComponentPropsWithRef,
  ReactNode,
} from "react";
import { useLocale } from "../provider/context";
import { Table } from "../table";
import type {
  Cell,
  Column,
  DataGridContextValue,
  DataGridHeaderCellContextValue,
  DataGridHeaderGroupContextValue,
  DataGridRowContextValue,
  Header,
  Row,
} from "./data-grid.context";
import {
  DataGridContext,
  DataGridHeaderCellContext,
  DataGridHeaderGroupContext,
  DataGridRowContext,
  useDataGridContext,
  useDataGridHeaderCellContext,
  useDataGridHeaderGroupContext,
  useDataGridRowContext,
} from "./data-grid.context";
import { type DataGridFeatures, dataGridFeatures } from "./data-grid.features";

/** @typeParam TData - Row shape passed to `columns` and `data`. */
export type DataGridProps<TData extends RowData> = {
  children: ReactNode;
  className?: string;
  /**
   * TanStack Table features. Defaults to the DataGrid kitchen-sink preset.
   *
   * @defaultValue dataGridFeatures
   */
  features?: DataGridFeatures;
} & Omit<TableOptions<DataGridFeatures, TData>, "features"> &
  DataGridRootContract;

interface DataGridHeaderProps {
  children: ReactNode;
}

type DataGridHeaderRowProps = ComponentProps<typeof Table.Row>;

interface DataGridHeadProps extends ComponentProps<typeof Table.Head> {
  /**
   * Renders a single column header.
   *
   * @remarks
   *   When omitted, renders every visible header in the group.
   */
  columnId?: string;
  /**
   * Whether to allow stacked filter controls in the header cell.
   *
   * @defaultValue false
   */
  filter?: boolean;
}

interface DataGridBodyProps extends DataGridBodyContract {
  children: ReactNode;
  empty?: ReactNode;
}

interface DataGridVirtualBodyProps extends DataGridBodyProps {
  /**
   * Estimated row height in pixels for the virtualizer.
   *
   * @defaultValue 40
   */
  estimateSize?: number;
  /**
   * Extra rows to render outside the viewport.
   *
   * @defaultValue 8
   */
  overscan?: number;
  /**
   * Height applied to the table scroll wrapper (CSS length).
   *
   * @defaultValue "calc(var(--spacing) * 96)"
   */
  viewportHeight?: string;
}

type DataGridRowProps = ComponentProps<typeof Table.Row>;

interface DataGridCellProps extends ComponentProps<typeof Table.Cell> {
  /**
   * Renders a single column cell.
   *
   * @remarks
   *   When omitted, renders every visible cell in the row.
   */
  columnId?: string;
}

interface DataGridEmptyProps extends ComponentProps<typeof Table.Row> {
  colSpan?: number;
  children?: ReactNode;
}

interface DataGridRowProviderProps<TData extends RowData> {
  row: Row<DataGridFeatures, TData>;
  children: ReactNode;
}

// #region Hooks
/**
 * Returns the TanStack Table instance from the nearest DataGrid context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The table instance for the current row model.
 */
export function useDataGrid<TData extends RowData>() {
  return useDataGridContext<TData>().table;
}

/**
 * Returns the header group from the nearest DataGrid.Header context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The active header group.
 */
export function useDataGridHeaderGroup<TData extends RowData>() {
  return useDataGridHeaderGroupContext<TData>().headerGroup;
}

/**
 * Returns the row from the nearest DataGrid.Row context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The active table row.
 */
export function useDataGridRow<TData extends RowData>() {
  return useDataGridRowContext<TData>().row;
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

function columnSizeStyle<TData extends RowData>(
  column: Column<DataGridFeatures, TData, unknown>,
  enabled: boolean,
): CSSProperties | undefined {
  if (!enabled) {
    return undefined;
  }

  return {
    minWidth: column.columnDef.minSize,
    width: column.getSize(),
  };
}

function Header<TData extends RowData>({ children }: DataGridHeaderProps) {
  const table = useDataGridContext<TData>().table;

  return (
    <>
      {table.getHeaderGroups().map((headerGroup) => (
        <DataGridHeaderGroupContext
          key={headerGroup.id}
          value={{ headerGroup } as DataGridHeaderGroupContextValue<RowData>}
        >
          {children}
        </DataGridHeaderGroupContext>
      ))}
    </>
  );
}

function HeaderRow(props: DataGridHeaderRowProps) {
  return <Table.Row {...props} data-data-grid-header-row="" />;
}

function ColumnResizer({ className, ...rest }: ComponentPropsWithRef<"div">) {
  const { m } = useLocale();
  const headerCell = useDataGridHeaderCellContext();
  const { slots, table } = useDataGridContext();

  if (!headerCell) {
    return null;
  }

  const { header } = headerCell;

  if (!header.column.getCanResize()) {
    return null;
  }

  return (
    // biome-ignore lint/a11y/useSemanticElements: focusable window-splitter handle; <hr> cannot take focus
    <div
      {...rest}
      aria-label={m("dataGrid.resizeColumn")}
      aria-orientation="vertical"
      aria-valuenow={header.column.getSize()}
      className={slots.columnResizer({
        className,
        resizing: header.column.getIsResizing(),
      })}
      data-data-grid-column-resizer=""
      onDoubleClick={() => header.column.resetSize()}
      onKeyDown={(event) => {
        rest.onKeyDown?.(event);
        const delta =
          event.key === "ArrowRight" ? 10 : event.key === "ArrowLeft" ? -10 : 0;
        if (event.key === "Enter") {
          event.preventDefault();
          header.column.resetSize();

          return;
        }
        if (!delta) {
          return;
        }
        event.preventDefault();
        const { minSize = 20, maxSize = Number.POSITIVE_INFINITY } =
          header.column.columnDef;
        const size = Math.min(
          maxSize,
          Math.max(minSize, header.column.getSize() + delta),
        );
        table.setColumnSizing((old) => ({ ...old, [header.column.id]: size }));
      }}
      onMouseDown={header.getResizeHandler()}
      onTouchStart={header.getResizeHandler()}
      role="separator"
      tabIndex={0}
    />
  );
}

function HeadCell<TData extends RowData>({
  header,
  children,
  className,
  filter = false,
  ...rest
}: DataGridHeadProps & { header: Header<DataGridFeatures, TData, unknown> }) {
  const { slots, table } = useDataGridContext<TData>();
  const sizingEnabled = Boolean(table.options.enableColumnResizing);
  const headClassName = cn(filter && slots.filterHead(), className);

  return (
    <DataGridHeaderCellContext
      value={{ header } as DataGridHeaderCellContextValue<RowData>}
    >
      <Table.Head
        aria-sort={getAriaSort(header.column)}
        {...rest}
        className={slots.head({
          className: headClassName,
          sizing: sizingEnabled,
        })}
        data-data-grid-head=""
        style={{
          ...columnSizeStyle(header.column, sizingEnabled),
          ...rest.style,
        }}
      >
        {children ?? (
          <>
            {flexRender(header.column.columnDef.header, header.getContext())}
            {sizingEnabled ? <ColumnResizer /> : null}
          </>
        )}
      </Table.Head>
    </DataGridHeaderCellContext>
  );
}

function Head<TData extends RowData>({
  columnId,
  children,
  className,
  filter = false,
  ...rest
}: DataGridHeadProps) {
  const { headerGroup } = useDataGridHeaderGroupContext<TData>();

  if (columnId) {
    const header = headerGroup.headers.find(
      (item) => item.column.id === columnId,
    );

    if (!header) {
      return null;
    }

    return (
      <HeadCell {...rest} className={className} filter={filter} header={header}>
        {children}
      </HeadCell>
    );
  }

  return (
    <>
      {headerGroup.headers.map((header) => (
        <HeadCell
          {...rest}
          className={className}
          filter={filter}
          header={header}
          key={header.id}
        />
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
export function renderDataGridCell<TData extends RowData>(
  cell: Cell<DataGridFeatures, TData, unknown>,
) {
  if (cell.getIsPlaceholder()) {
    return null;
  }

  if (cell.getIsAggregated()) {
    return flexRender(
      cell.column.columnDef.aggregatedCell ?? cell.column.columnDef.cell,
      cell.getContext(),
    );
  }

  return flexRender(cell.column.columnDef.cell, cell.getContext());
}

function Body<TData extends RowData>({
  children,
  empty = null,
}: DataGridBodyProps) {
  const table = useDataGridContext<TData>().table;
  const rows = table.getRowModel().rows;

  if (rows.length === 0) {
    return empty;
  }

  return (
    <>
      {rows.map((row) => (
        <DataGridRowContext
          key={row.id}
          value={{ row } as DataGridRowContextValue<RowData>}
        >
          {children}
        </DataGridRowContext>
      ))}
    </>
  );
}

function VirtualBody<TData extends RowData>({
  children,
  empty = null,
  estimateSize = 40,
  overscan = 8,
  viewportHeight = "calc(var(--spacing) * 96)",
}: DataGridVirtualBodyProps) {
  const { slots, table } = useDataGridContext<TData>();
  const rows = table.getRowModel().rows;
  const anchorRef = useRef<HTMLTableRowElement>(null);
  const [scrollElement, setScrollElement] = useState<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const wrapper = anchorRef.current?.closest(
      "[data-table-wrapper]",
    ) as HTMLElement | null;

    setScrollElement(wrapper);

    if (wrapper) {
      wrapper.style.height = viewportHeight;
    }

    return () => {
      if (wrapper) {
        wrapper.style.height = "";
      }
    };
  }, [viewportHeight]);

  const virtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => estimateSize,
    getScrollElement: () => scrollElement,
    overscan,
  });

  if (rows.length === 0) {
    return (
      <>
        <tr className={slots.anchor()} ref={anchorRef} />
        {empty}
      </>
    );
  }

  const virtualRows = virtualizer.getVirtualItems();
  const paddingTop = virtualRows[0]?.start ?? 0;
  const paddingBottom =
    virtualizer.getTotalSize() -
    (virtualRows[virtualRows.length - 1]?.end ?? 0);

  return (
    <>
      {paddingTop > 0 ? (
        <tr data-data-grid-virtual-spacer="" ref={anchorRef}>
          <td
            colSpan={table.getAllColumns().length}
            style={{ height: paddingTop }}
          />
        </tr>
      ) : (
        <tr className={slots.anchor()} ref={anchorRef} />
      )}
      {virtualRows.map((virtualRow) => {
        const row = rows[virtualRow.index];

        if (!row) {
          return null;
        }

        return (
          <DataGridRowContext
            key={row.id}
            value={{ row } as DataGridRowContextValue<RowData>}
          >
            {children}
          </DataGridRowContext>
        );
      })}
      {paddingBottom > 0 ? (
        <tr data-data-grid-virtual-spacer="">
          <td
            colSpan={table.getAllColumns().length}
            style={{ height: paddingBottom }}
          />
        </tr>
      ) : null}
    </>
  );
}

function RowProvider<TData extends RowData>({
  row,
  children,
}: DataGridRowProviderProps<TData>) {
  return (
    <DataGridRowContext value={{ row } as DataGridRowContextValue<RowData>}>
      {children}
    </DataGridRowContext>
  );
}

function Row<TData extends RowData>({
  className,
  style,
  ...rest
}: DataGridRowProps) {
  const { slots } = useDataGridContext<TData>();
  const row = useDataGridRowContext<TData>().row;

  return (
    <Table.Row
      {...rest}
      aria-expanded={row.getCanExpand() ? row.getIsExpanded() : undefined}
      className={slots.row({ className })}
      data-depth={row.depth}
      data-expanded={row.getIsExpanded() ? "true" : undefined}
      data-grouped={row.getIsGrouped() ? "true" : undefined}
      data-data-grid-row=""
      data-selected={row.getIsSelected() || undefined}
      data-state={row.getIsSelected() ? "selected" : undefined}
      style={style}
    />
  );
}

function Cell<TData extends RowData>({
  columnId,
  children,
  className,
  style,
  ...rest
}: DataGridCellProps) {
  const table = useDataGridContext<TData>().table;
  const row = useDataGridRowContext<TData>().row;
  const sizingEnabled = Boolean(table.options.enableColumnResizing);

  if (columnId) {
    const cell = row
      .getVisibleCells()
      .find((item) => item.column.id === columnId);

    if (!cell) {
      return null;
    }

    return (
      <Table.Cell
        {...rest}
        className={className}
        data-data-grid-cell=""
        style={{
          ...columnSizeStyle(cell.column, sizingEnabled),
          ...style,
        }}
      >
        {children ?? renderDataGridCell(cell)}
      </Table.Cell>
    );
  }

  return (
    <>
      {row.getVisibleCells().map((cell) => (
        <Table.Cell
          {...rest}
          className={className}
          data-data-grid-cell=""
          key={cell.id}
          style={{
            ...columnSizeStyle(cell.column, sizingEnabled),
            ...style,
          }}
        >
          {renderDataGridCell(cell)}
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
}: DataGridEmptyProps) {
  const { m } = useLocale();
  const children = m("dataGrid.empty", childrenProp);
  const { slots, table } = useDataGridContext();
  const span = colSpan ?? table.getAllColumns().length;

  return (
    <Table.Row {...rest} className={className} data-data-grid-empty="">
      <Table.Cell className={slots.empty()} colSpan={span}>
        {children}
      </Table.Cell>
    </Table.Row>
  );
}

function Toolbar({ className, ...rest }: ComponentPropsWithRef<"div">) {
  const { slots } = useDataGridContext();

  return (
    <div
      {...rest}
      className={slots.toolbar({ className })}
      data-data-grid-toolbar=""
    />
  );
}

function Footer({ className, ...rest }: ComponentPropsWithRef<"div">) {
  const { slots } = useDataGridContext();

  return (
    <div
      {...rest}
      className={slots.footer({ className })}
      data-data-grid-footer=""
    />
  );
}

function Root<TData extends RowData>({
  children,
  recipe = dataGridRecipe,
  className,
  columnResizeMode = "onChange",
  features = dataGridFeatures,
  ...rest
}: DataGridProps<TData>) {
  const table = useTable({
    ...rest,
    columnResizeMode,
    features,
  });
  const slots = recipe();

  const contextValue = useMemo(() => ({ slots, table }), [slots, table]);

  return (
    <DataGridContext value={contextValue as DataGridContextValue<RowData>}>
      <div className={slots.root({ className })} data-data-grid-root="">
        {children}
      </div>
    </DataGridContext>
  );
}

export function DataGrid<TData extends RowData>(props: DataGridProps<TData>) {
  return Root(props);
}

DataGrid.Body = Body;

DataGrid.Cell = Cell;

DataGrid.ColumnResizer = ColumnResizer;

DataGrid.Empty = Empty;

DataGrid.Footer = Footer;

DataGrid.Head = Head;

DataGrid.Header = Header;

DataGrid.HeaderRow = HeaderRow;

DataGrid.Row = Row;

DataGrid.RowProvider = RowProvider;

DataGrid.Toolbar = Toolbar;

DataGrid.VirtualBody = VirtualBody;
// #endregion

// #region Display Names
Header.displayName = "DataGrid.Header";
HeaderRow.displayName = "DataGrid.HeaderRow";
ColumnResizer.displayName = "DataGrid.ColumnResizer";
Head.displayName = "DataGrid.Head";
Body.displayName = "DataGrid.Body";
VirtualBody.displayName = "DataGrid.VirtualBody";
RowProvider.displayName = "DataGrid.RowProvider";
Row.displayName = "DataGrid.Row";
Cell.displayName = "DataGrid.Cell";
Empty.displayName = "DataGrid.Empty";
Toolbar.displayName = "DataGrid.Toolbar";
Footer.displayName = "DataGrid.Footer";
DataGrid.displayName = "DataGrid";
// #endregion

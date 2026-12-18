import type { DataGridBodyContract } from "@pisagor/contracts";
import { dataGridRecipe } from "@pisagor/recipes";
import {
  cn,
  getColumnAriaSort,
  handleColumnResizeKeyDown,
} from "@pisagor/utils";
import type { RowData, TableOptions } from "@tanstack/solid-table";
import { createTable, flexRender } from "@tanstack/solid-table";
import { createVirtualizer } from "@tanstack/solid-virtual";
import type { ComponentProps, JSX } from "solid-js";
import {
  createSignal,
  For,
  onCleanup,
  onMount,
  Show,
  splitProps,
} from "solid-js";
import { useLocale } from "../provider/context";
import { Table } from "../table";
import type { TableCellProps, TableHeadProps, TableRowProps } from "../table";
import type {
  Cell,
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

export type DataGridProps<TData extends RowData> = {
  children: JSX.Element;
  class?: string;
  features?: DataGridFeatures;
} & Omit<TableOptions<DataGridFeatures, TData>, "features">;

interface DataGridHeaderProps {
  children: JSX.Element;
}

type DataGridHeaderRowProps = TableRowProps;

interface DataGridHeadProps extends TableHeadProps {
  columnId?: string;
  filter?: boolean;
}

interface DataGridBodyProps extends DataGridBodyContract {
  children: JSX.Element;
  empty?: JSX.Element;
}

interface DataGridVirtualBodyProps extends DataGridBodyProps {
  estimateSize?: number;
  overscan?: number;
  viewportHeight?: string;
}

type DataGridRowProps = TableRowProps;

interface DataGridCellProps extends TableCellProps {
  columnId?: string;
}

interface DataGridEmptyProps extends TableRowProps {
  colSpan?: number;
  children?: JSX.Element;
}

type DataGridColumnResizerProps = ComponentProps<"div">;

interface DataGridRowProviderProps<TData extends RowData> {
  row: Row<DataGridFeatures, TData>;
  children: JSX.Element;
}

type DataGridToolbarProps = ComponentProps<"div">;
type DataGridFooterProps = ComponentProps<"div">;

export function useDataGrid<TData extends RowData>() {
  return useDataGridContext<TData>().table;
}

export function useDataGridHeaderGroup<TData extends RowData>() {
  return useDataGridHeaderGroupContext<TData>().headerGroup;
}

export function useDataGridRow<TData extends RowData>() {
  return useDataGridRowContext<TData>().row;
}

function columnSizeStyle<TData extends RowData>(
  column: import("./data-grid.context").Column<
    DataGridFeatures,
    TData,
    unknown
  >,
  enabled: boolean,
): JSX.CSSProperties | undefined {
  if (!enabled) return undefined;

  return {
    "min-width": `${column.columnDef.minSize}px`,
    width: `${column.getSize()}px`,
  };
}

function Header<TData extends RowData>(
  props: DataGridHeaderProps,
): JSX.Element {
  const table = useDataGridContext<TData>().table;

  return (
    <For each={table.getHeaderGroups()}>
      {(headerGroup) => (
        <DataGridHeaderGroupContext
          value={{ headerGroup } as DataGridHeaderGroupContextValue<RowData>}
        >
          {props.children}
        </DataGridHeaderGroupContext>
      )}
    </For>
  );
}

function HeaderRow(props: DataGridHeaderRowProps): JSX.Element {
  return <Table.Row {...props} data-data-grid-header-row="" />;
}

function ColumnResizer(props: DataGridColumnResizerProps): JSX.Element {
  const { m } = useLocale();
  const [local, rest] = splitProps(props, ["class"]);
  const headerCell = useDataGridHeaderCellContext();
  const { slots, table } = useDataGridContext();

  return (
    <Show when={headerCell}>
      {(cell) => {
        const header = () => cell().header;

        return (
          <Show when={header().column.getCanResize()}>
            {/* biome-ignore lint/a11y/useSemanticElements: focusable window-splitter handle; <hr> cannot take focus */}
            <div
              {...rest}
              aria-label={m("dataGrid.resizeColumn")}
              aria-orientation="vertical"
              aria-valuenow={header().column.getSize()}
              class={slots.columnResizer({
                class: local.class,
                resizing: header().column.getIsResizing(),
              })}
              data-data-grid-column-resizer=""
              onDblClick={() => header().column.resetSize()}
              onKeyDown={(event) =>
                handleColumnResizeKeyDown(event, header().column, (id, size) =>
                  table.setColumnSizing((old) => ({ ...old, [id]: size })),
                )
              }
              onMouseDown={header().getResizeHandler()}
              onTouchStart={header().getResizeHandler()}
              role="separator"
              tabIndex={0}
            />
          </Show>
        );
      }}
    </Show>
  );
}

function HeadCell<TData extends RowData>(
  props: DataGridHeadProps & {
    header: Header<DataGridFeatures, TData, unknown>;
  },
): JSX.Element {
  const [local, rest] = splitProps(props, [
    "header",
    "children",
    "class",
    "filter",
    "style",
  ]);
  const { slots, table } = useDataGridContext<TData>();
  const sizingEnabled = () => Boolean(table.options.enableColumnResizing);
  const headClass = () => cn(local.filter && slots.filterHead(), local.class);

  return (
    <DataGridHeaderCellContext
      value={
        { header: local.header } as DataGridHeaderCellContextValue<RowData>
      }
    >
      <Table.Head
        aria-sort={getColumnAriaSort(local.header.column)}
        {...rest}
        class={slots.head({ class: headClass(), sizing: sizingEnabled() })}
        data-data-grid-head=""
        style={{
          ...columnSizeStyle(local.header.column, sizingEnabled()),
          ...(local.style as JSX.CSSProperties | undefined),
        }}
      >
        <Show
          fallback={
            <>
              {flexRender(
                local.header.column.columnDef.header,
                local.header.getContext(),
              )}
              <Show when={sizingEnabled()}>
                <ColumnResizer />
              </Show>
            </>
          }
          when={local.children}
        >
          {local.children}
        </Show>
      </Table.Head>
    </DataGridHeaderCellContext>
  );
}

function Head<TData extends RowData>(props: DataGridHeadProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "columnId",
    "children",
    "class",
    "filter",
  ]);
  const { headerGroup } = useDataGridHeaderGroupContext<TData>();

  return (
    <Show
      fallback={
        <For each={headerGroup.headers}>
          {(header) => (
            <HeadCell
              {...rest}
              class={local.class}
              filter={local.filter}
              header={header}
            />
          )}
        </For>
      }
      when={local.columnId}
    >
      {(columnId) => {
        const header = headerGroup.headers.find(
          (item) => item.column.id === columnId(),
        );

        return (
          <Show when={header}>
            {(h) => (
              <HeadCell
                {...rest}
                class={local.class}
                filter={local.filter}
                header={h()}
              >
                {local.children}
              </HeadCell>
            )}
          </Show>
        );
      }}
    </Show>
  );
}

export function renderDataGridCell<TData extends RowData>(
  cell: Cell<DataGridFeatures, TData, unknown>,
) {
  if (cell.getIsPlaceholder()) return null;
  if (cell.getIsAggregated()) {
    return flexRender(
      cell.column.columnDef.aggregatedCell ?? cell.column.columnDef.cell,
      cell.getContext(),
    );
  }

  return flexRender(cell.column.columnDef.cell, cell.getContext());
}

function Body<TData extends RowData>(props: DataGridBodyProps): JSX.Element {
  const table = useDataGridContext<TData>().table;
  const rows = () => table.getRowModel().rows;

  return (
    <Show fallback={props.empty} when={rows().length > 0}>
      <For each={rows()}>
        {(row) => (
          <DataGridRowContext
            value={{ row } as DataGridRowContextValue<RowData>}
          >
            {props.children}
          </DataGridRowContext>
        )}
      </For>
    </Show>
  );
}

function VirtualBody<TData extends RowData>(
  props: DataGridVirtualBodyProps,
): JSX.Element {
  const [local] = splitProps(props, [
    "children",
    "empty",
    "estimateSize",
    "overscan",
    "viewportHeight",
  ]);
  const estimateSize = () => local.estimateSize ?? 40;
  const overscan = () => local.overscan ?? 8;
  const viewportHeight = () =>
    local.viewportHeight ?? "calc(var(--spacing) * 96)";

  const { slots, table } = useDataGridContext<TData>();
  const rows = () => table.getRowModel().rows;
  const [scrollElement, setScrollElement] = createSignal<HTMLElement | null>(
    null,
  );
  let anchorRef: HTMLTableRowElement | undefined;

  onMount(() => {
    const wrapper = anchorRef?.closest(
      "[data-table-wrapper]",
    ) as HTMLElement | null;
    setScrollElement(wrapper);
    if (wrapper) {
      wrapper.style.height = viewportHeight();
    }
    onCleanup(() => {
      if (wrapper) wrapper.style.height = "";
    });
  });

  const virtualizer = createVirtualizer({
    get count() {
      return rows().length;
    },
    estimateSize: () => estimateSize(),
    getScrollElement: () => scrollElement(),
    get overscan() {
      return overscan();
    },
  });

  const virtualRows = () => virtualizer.getVirtualItems();
  const paddingTop = () => virtualRows()[0]?.start ?? 0;
  const paddingBottom = () => {
    const items = virtualRows();

    return virtualizer.getTotalSize() - (items[items.length - 1]?.end ?? 0);
  };

  return (
    <Show
      fallback={
        <>
          <tr class={slots.anchor()} ref={(el) => (anchorRef = el)} />
          {local.empty}
        </>
      }
      when={rows().length > 0}
    >
      <Show
        fallback={<tr class={slots.anchor()} ref={(el) => (anchorRef = el)} />}
        when={paddingTop() > 0}
      >
        <tr data-data-grid-virtual-spacer="" ref={(el) => (anchorRef = el)}>
          <td
            colSpan={table.getAllColumns().length}
            style={{ height: `${paddingTop()}px` }}
          />
        </tr>
      </Show>
      <For each={virtualRows()}>
        {(virtualRow) => {
          const row = () => rows()[virtualRow.index];

          return (
            <Show when={row()}>
              {(r) => (
                <DataGridRowContext
                  value={{ row: r() } as DataGridRowContextValue<RowData>}
                >
                  {local.children}
                </DataGridRowContext>
              )}
            </Show>
          );
        }}
      </For>
      <Show when={paddingBottom() > 0}>
        <tr data-data-grid-virtual-spacer="">
          <td
            colSpan={table.getAllColumns().length}
            style={{ height: `${paddingBottom()}px` }}
          />
        </tr>
      </Show>
    </Show>
  );
}

function RowProvider<TData extends RowData>(
  props: DataGridRowProviderProps<TData>,
): JSX.Element {
  return (
    <DataGridRowContext
      value={{ row: props.row } as DataGridRowContextValue<RowData>}
    >
      {props.children}
    </DataGridRowContext>
  );
}

function Row<TData extends RowData>(props: DataGridRowProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class", "style"]);
  const { slots } = useDataGridContext<TData>();
  const row = useDataGridRowContext<TData>().row;

  return (
    <Table.Row
      {...rest}
      aria-expanded={row.getCanExpand() ? row.getIsExpanded() : undefined}
      class={slots.row({ class: local.class })}
      data-depth={row.depth}
      data-expanded={row.getIsExpanded() ? "true" : undefined}
      data-grouped={row.getIsGrouped() ? "true" : undefined}
      data-data-grid-row=""
      data-selected={row.getIsSelected() || undefined}
      data-state={row.getIsSelected() ? "selected" : undefined}
      style={local.style}
    />
  );
}

function Cell<TData extends RowData>(props: DataGridCellProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "columnId",
    "children",
    "class",
    "style",
  ]);
  const table = useDataGridContext<TData>().table;
  const row = useDataGridRowContext<TData>().row;
  const sizingEnabled = () => Boolean(table.options.enableColumnResizing);

  return (
    <Show
      fallback={
        <For each={row.getVisibleCells()}>
          {(cell) => (
            <Table.Cell
              {...rest}
              class={local.class}
              data-data-grid-cell=""
              style={{
                ...columnSizeStyle(cell.column, sizingEnabled()),
                ...(local.style as JSX.CSSProperties | undefined),
              }}
            >
              {renderDataGridCell(cell)}
            </Table.Cell>
          )}
        </For>
      }
      when={local.columnId}
    >
      {(columnId) => {
        const cell = row
          .getVisibleCells()
          .find((item) => item.column.id === columnId());

        return (
          <Show when={cell}>
            {(c) => (
              <Table.Cell
                {...rest}
                class={local.class}
                data-data-grid-cell=""
                style={{
                  ...columnSizeStyle(c().column, sizingEnabled()),
                  ...(local.style as JSX.CSSProperties | undefined),
                }}
              >
                {local.children ?? renderDataGridCell(c())}
              </Table.Cell>
            )}
          </Show>
        );
      }}
    </Show>
  );
}

function Empty(props: DataGridEmptyProps): JSX.Element {
  const { m } = useLocale();
  const [local, rest] = splitProps(props, ["children", "colSpan", "class"]);
  const { slots, table } = useDataGridContext();
  const span = () => local.colSpan ?? table.getAllColumns().length;

  return (
    <Table.Row {...rest} class={local.class} data-data-grid-empty="">
      <Table.Cell class={slots.empty()} colSpan={span()}>
        {m("dataGrid.empty", local.children)}
      </Table.Cell>
    </Table.Row>
  );
}

function Toolbar(props: DataGridToolbarProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);
  const { slots } = useDataGridContext();

  return (
    <div
      {...rest}
      class={slots.toolbar({ class: local.class })}
      data-data-grid-toolbar=""
    />
  );
}

function Footer(props: DataGridFooterProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);
  const { slots } = useDataGridContext();

  return (
    <div
      {...rest}
      class={slots.footer({ class: local.class })}
      data-data-grid-footer=""
    />
  );
}

function Root<TData extends RowData>(props: DataGridProps<TData>): JSX.Element {
  const [local, rest] = splitProps(
    props as DataGridProps<TData> & Record<string, unknown>,
    ["children", "recipe", "class", "features", "columnResizeMode"],
  );
  const features = () =>
    (local.features as DataGridFeatures | undefined) ?? dataGridFeatures;
  const recipe = () =>
    (local.recipe as typeof dataGridRecipe | undefined) ?? dataGridRecipe;
  const slots = () => recipe()();
  const columnResizeMode = () =>
    (local.columnResizeMode as "onChange" | "onEnd" | undefined) ?? "onChange";

  const table = createTable({
    ...(rest as Omit<TableOptions<DataGridFeatures, TData>, "features">),
    columnResizeMode: columnResizeMode(),
    features: features() as DataGridFeatures,
  });

  return (
    <DataGridContext
      value={{ slots: slots(), table } as DataGridContextValue<RowData>}
    >
      <div
        class={slots().base({ class: local.class as string | undefined })}
        data-data-grid-root=""
      >
        {local.children as JSX.Element}
      </div>
    </DataGridContext>
  );
}

export function DataGrid<TData extends RowData>(
  props: DataGridProps<TData>,
): JSX.Element {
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

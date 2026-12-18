import type { DataGridBodyContract } from "@pisagor/contracts";
import { type DataGridRecipe, dataGridRecipe } from "@pisagor/recipes";
import {
  cn,
  getColumnAriaSort,
  handleColumnResizeKeyDown,
} from "@pisagor/utils";
import type {
  Cell as TableCell,
  Column as TableColumn,
  ColumnResizeMode,
  Header as TableHeader,
  HeaderGroup as TableHeaderGroup,
  Row as TableRow,
  RowData,
  TableOptions,
  Table as TableType,
} from "@tanstack/vue-table";
import { useTable } from "@tanstack/vue-table";
import { useVirtualizer } from "@tanstack/vue-virtual";
import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch,
} from "vue";
import type { CSSProperties, PropType, VNodeChild } from "vue";
import { useLocale } from "../provider/context";
import { Table } from "../table";
import { type ClassValue, createContext } from "../../internal";
import { type DataGridFeatures, dataGridFeatures } from "./data-grid.features";

type ArkPart = Parameters<typeof h>[0];

// #region Types
interface DataGridContextValue<TData extends RowData> {
  slots: DataGridRecipe;
  table: TableType<DataGridFeatures, TData>;
}

interface DataGridHeaderGroupContextValue<TData extends RowData> {
  headerGroup: TableHeaderGroup<DataGridFeatures, TData>;
}

interface DataGridHeaderCellContextValue<TData extends RowData> {
  header: TableHeader<DataGridFeatures, TData, unknown>;
}

interface DataGridRowContextValue<TData extends RowData> {
  row: TableRow<DataGridFeatures, TData>;
}

/** @typeParam TData - Row shape passed to `columns` and `data`. */
export type DataGridProps<TData extends RowData = RowData> = {
  class?: unknown;
  /**
   * TanStack Table features. Defaults to the DataGrid kitchen-sink preset.
   *
   * @defaultValue dataGridFeatures
   */
  features?: DataGridFeatures;
} & Omit<TableOptions<DataGridFeatures, TData>, "features">;

interface DataGridBodyProps extends DataGridBodyContract {
  empty?: VNodeChild;
}

interface DataGridHeadProps {
  class?: unknown;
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
// #endregion

// #region Context + Hooks
const [provideDataGridContext, useDataGridContextBase] =
  createContext("DataGrid")<DataGridContextValue<RowData>>();

const [provideDataGridHeaderGroupContext, useDataGridHeaderGroupContextBase] =
  createContext("DataGridHeaderGroup")<
    DataGridHeaderGroupContextValue<RowData>
  >();

const [provideDataGridHeaderCellContext, useDataGridHeaderCellContextBase] =
  createContext("DataGridHeaderCell")<DataGridHeaderCellContextValue<RowData>>({
    strict: false,
  });

const [provideDataGridRowContext, useDataGridRowContextBase] =
  createContext("Row")<DataGridRowContextValue<RowData>>();

/**
 * Returns the TanStack Table instance from the nearest DataGrid context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The table instance for the current row model.
 */
export function useDataGrid<TData extends RowData>() {
  const context =
    useDataGridContextBase() as unknown as DataGridContextValue<TData>;

  return context.table;
}

/**
 * Returns the header group from the nearest DataGrid.Header context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The active header group.
 */
export function useDataGridHeaderGroup<TData extends RowData>() {
  return useDataGridHeaderGroupContextBase() as unknown as TableHeaderGroup<
    DataGridFeatures,
    TData
  >;
}

/**
 * Returns the row from the nearest DataGrid.Row context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The active table row.
 */
export function useDataGridRow<TData extends RowData>() {
  return useDataGridRowContextBase() as unknown as TableRow<
    DataGridFeatures,
    TData
  >;
}

function useDataGridHeaderCellContext<TData extends RowData>() {
  return useDataGridHeaderCellContextBase() as
    DataGridHeaderCellContextValue<TData> | undefined;
}

function columnSizeStyle(
  column: TableColumn<DataGridFeatures, RowData, unknown>,
  enabled: boolean,
): CSSProperties | undefined {
  if (!enabled) {
    return undefined;
  }

  return {
    minWidth: `${column.columnDef.minSize}px`,
    width: `${column.getSize()}px`,
  };
}

function flexRender(template: unknown, context: unknown): VNodeChild {
  if (template === null || template === undefined) return null;
  if (typeof template === "function")
    return (template as (ctx: unknown) => VNodeChild)(context);

  return template as VNodeChild;
}

/**
 * Renders a table cell using the column definition's cell renderer.
 *
 * @typeParam TData - Row shape for the cell context.
 * @returns The rendered cell content, or null for placeholder cells.
 */
export function renderDataGridCell<TData extends RowData>(
  cell: TableCell<DataGridFeatures, TData, unknown>,
): VNodeChild {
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

export type {
  TableCell,
  TableColumn,
  TableHeader,
  TableHeaderGroup,
  TableRow,
  TableType,
};
// #endregion

// #region Parts
export const Root = defineComponent({
  inheritAttrs: false,
  name: "Root",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
    recipe: {
      default: dataGridRecipe,
      type: Function as PropType<typeof dataGridRecipe>,
    },
  },
  setup(props, { attrs, slots }) {
    const options = new Proxy(
      {},
      {
        get(_target, key: string) {
          switch (key) {
            case "columnResizeMode":
              return (
                (attrs.columnResizeMode as ColumnResizeMode | undefined) ??
                "onChange"
              );
            case "data":
              return (attrs.data as RowData[] | undefined) ?? [];
            case "features":
              return (
                (attrs.features as DataGridFeatures | undefined) ??
                dataGridFeatures
              );
            default:
              return (attrs as Record<string, unknown>)[key];
          }
        },
        getOwnPropertyDescriptor() {
          return { configurable: true, enumerable: true };
        },
        has(_target, key: string) {
          return (
            key in attrs ||
            key === "columnResizeMode" ||
            key === "data" ||
            key === "features"
          );
        },
        ownKeys() {
          return Array.from(
            new Set([
              ...Reflect.ownKeys(attrs),
              "columnResizeMode",
              "data",
              "features",
            ]),
          );
        },
      },
    ) as TableOptions<DataGridFeatures, RowData>;

    const table = useTable(options);
    const variantSlots = props.recipe();
    const contextValue = computed<DataGridContextValue<RowData>>(() => ({
      slots: variantSlots,
      table,
    }));

    provideDataGridContext(contextValue);

    return () =>
      h(
        "div" as ArkPart,
        {
          class: cn(variantSlots.base(), props.class),
          "data-part": "root",
          "data-scope": "data-grid",
        },
        () => slots.default?.(),
      );
  },
});

export const Header = defineComponent({
  inheritAttrs: false,
  name: "Header",
  setup(_, { slots }) {
    return () => {
      const { table } =
        useDataGridContextBase() as unknown as DataGridContextValue<RowData>;

      return table
        .getHeaderGroups()
        .map((headerGroup) =>
          h(HeaderGroupProvider, { headerGroup, key: headerGroup.id }, () =>
            slots.default?.(),
          ),
        );
    };
  },
});

export const HeaderGroupProvider = defineComponent({
  inheritAttrs: false,
  name: "HeaderGroupProvider",
  props: {
    headerGroup: {
      required: true,
      type: Object as PropType<TableHeaderGroup<DataGridFeatures, RowData>>,
    },
  },
  setup(props, { slots }) {
    provideDataGridHeaderGroupContext(
      computed(() => ({ headerGroup: props.headerGroup })),
    );

    return () => slots.default?.();
  },
});

export const HeaderRow = defineComponent({
  inheritAttrs: false,
  name: "HeaderRow",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        Table.Row as ArkPart,
        {
          ...attrs,
          class: props.class,
          "data-part": "header-row",
          "data-scope": "data-grid",
        },
        () => slots.default?.(),
      );
  },
});

export const HeaderCellProvider = defineComponent({
  inheritAttrs: false,
  name: "HeaderCellProvider",
  props: {
    header: {
      required: true,
      type: Object as PropType<TableHeader<DataGridFeatures, RowData, unknown>>,
    },
  },
  setup(props, { slots }) {
    provideDataGridHeaderCellContext(
      computed(() => ({ header: props.header })),
    );

    return () => slots.default?.();
  },
});

export const ColumnResizer = defineComponent({
  inheritAttrs: false,
  name: "ColumnResizer",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
  },
  setup(props, { attrs }) {
    const { m } = useLocale();

    return () => {
      const headerCell = useDataGridHeaderCellContext<RowData>();
      const { slots: variantSlots, table } =
        useDataGridContextBase() as unknown as DataGridContextValue<RowData>;

      if (!headerCell) {
        return null;
      }

      const { header } = headerCell;

      if (!header.column.getCanResize()) {
        return null;
      }

      return h("div", {
        ...attrs,
        "aria-label": m("dataGrid.resizeColumn"),
        "aria-orientation": "vertical",
        "aria-valuenow": header.column.getSize(),
        class: variantSlots.columnResizer({
          class: props.class,
          resizing: header.column.getIsResizing(),
        }),
        "data-part": "column-resizer",
        "data-scope": "data-grid",
        onDblclick: () => header.column.resetSize(),
        onKeydown: (event: KeyboardEvent) =>
          handleColumnResizeKeyDown(event, header.column, (id, size) =>
            table.setColumnSizing((old) => ({ ...old, [id]: size })),
          ),
        onMousedown: header.getResizeHandler(),
        onTouchstart: header.getResizeHandler(),
        role: "separator",
        tabindex: 0,
      });
    };
  },
});

function renderHeadCell(
  header: TableHeader<DataGridFeatures, RowData, unknown>,
  props: DataGridHeadProps,
  attrs: Record<string, unknown>,
  slots: { default?: () => VNodeChild },
  table: TableType<DataGridFeatures, RowData>,
  variantSlots: DataGridRecipe,
) {
  const sizingEnabled = Boolean(table.options.enableColumnResizing);
  const headClass = cn(
    props.filter && variantSlots.filterHead(),
    props.class as string | undefined,
  );

  return h(HeaderCellProvider, { header, key: header.id }, () =>
    h(
      Table.Head as ArkPart,
      {
        "aria-sort": getColumnAriaSort(header.column),
        ...attrs,
        class: variantSlots.head({ class: headClass, sizing: sizingEnabled }),
        "data-part": "head",
        "data-scope": "data-grid",
        style: {
          ...columnSizeStyle(header.column, sizingEnabled),
          ...(attrs.style as CSSProperties | undefined),
        },
      },
      () =>
        slots.default?.() ?? [
          flexRender(header.column.columnDef.header, header.getContext()),
          sizingEnabled ? h(ColumnResizer) : null,
        ],
    ),
  );
}

export const Head = defineComponent({
  inheritAttrs: false,
  name: "Head",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
    columnId: {
      default: undefined,
      type: String as PropType<string | undefined>,
    },
    filter: { default: false, type: Boolean },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const { headerGroup } =
        useDataGridHeaderGroupContextBase() as unknown as DataGridHeaderGroupContextValue<RowData>;
      const { slots: variantSlots, table } =
        useDataGridContextBase() as unknown as DataGridContextValue<RowData>;

      if (props.columnId) {
        const header = headerGroup.headers.find(
          (item) => item.column.id === props.columnId,
        );

        if (!header) {
          return null;
        }

        return renderHeadCell(header, props, attrs, slots, table, variantSlots);
      }

      return headerGroup.headers.map((header) =>
        renderHeadCell(header, props, attrs, slots, table, variantSlots),
      );
    };
  },
});

export const Body = defineComponent({
  inheritAttrs: false,
  name: "Body",
  props: {
    empty: {
      default: undefined,
      type: [String, Number, Boolean, Object, Array] as PropType<
        DataGridBodyProps["empty"]
      >,
    },
  },
  setup(props, { slots }) {
    return () => {
      const { table } =
        useDataGridContextBase() as unknown as DataGridContextValue<RowData>;
      const rows = table.getRowModel().rows;

      if (rows.length === 0) {
        return props.empty ?? null;
      }

      return rows.map((row) =>
        h(RowProvider, { key: row.id, row }, () => slots.default?.()),
      );
    };
  },
});

export const RowProvider = defineComponent({
  inheritAttrs: false,
  name: "RowProvider",
  props: {
    row: {
      required: true,
      type: Object as PropType<TableRow<DataGridFeatures, RowData>>,
    },
  },
  setup(props, { slots }) {
    provideDataGridRowContext(computed(() => ({ row: props.row })));

    return () => slots.default?.();
  },
});

export const VirtualBody = defineComponent({
  inheritAttrs: false,
  name: "VirtualBody",
  props: {
    empty: {
      default: undefined,
      type: [String, Number, Boolean, Object, Array] as PropType<
        DataGridBodyProps["empty"]
      >,
    },
    estimateSize: { default: 40, type: Number },
    overscan: { default: 8, type: Number },
    viewportHeight: { default: "calc(var(--spacing) * 96)", type: String },
  },
  setup(props, { slots }) {
    const anchorRef = ref<HTMLTableRowElement | null>(null);
    const scrollElement = shallowRef<HTMLElement | null>(null);

    const findWrapper = () =>
      anchorRef.value?.closest("[data-table-wrapper]") as HTMLElement | null;

    const applyViewportHeight = () => {
      const wrapper = findWrapper();
      scrollElement.value = wrapper;

      if (wrapper) {
        wrapper.style.height = props.viewportHeight;
      }
    };

    onMounted(applyViewportHeight);
    watch(() => props.viewportHeight, applyViewportHeight);
    onBeforeUnmount(() => {
      const wrapper = findWrapper();

      if (wrapper) {
        wrapper.style.height = "";
      }
    });

    const { slots: variantSlots, table } =
      useDataGridContextBase() as unknown as DataGridContextValue<RowData>;

    const virtualizer = useVirtualizer(
      computed(() => ({
        count: table.getRowModel().rows.length,
        estimateSize: () => props.estimateSize,
        getScrollElement: () => scrollElement.value,
        overscan: props.overscan,
      })),
    );

    return () => {
      const rows = table.getRowModel().rows;

      if (rows.length === 0) {
        return [
          h("tr", { class: variantSlots.anchor(), ref: anchorRef }),
          props.empty ?? null,
        ];
      }

      const virtualRows = virtualizer.value.getVirtualItems();
      const paddingTop = virtualRows[0]?.start ?? 0;
      const paddingBottom =
        virtualizer.value.getTotalSize() -
        (virtualRows[virtualRows.length - 1]?.end ?? 0);

      return [
        paddingTop > 0
          ? h(
              "tr",
              {
                "data-part": "virtual-spacer",
                "data-scope": "data-grid",
                ref: anchorRef,
              },
              [
                h("td", {
                  colSpan: table.getAllColumns().length,
                  style: { height: `${paddingTop}px` },
                }),
              ],
            )
          : h("tr", { class: variantSlots.anchor(), ref: anchorRef }),
        ...virtualRows.map((virtualRow) => {
          const row = rows[virtualRow.index];

          if (!row) {
            return null;
          }

          return h(RowProvider, { key: row.id, row }, () => slots.default?.());
        }),
        paddingBottom > 0
          ? h(
              "tr",
              { "data-part": "virtual-spacer", "data-scope": "data-grid" },
              [
                h("td", {
                  colSpan: table.getAllColumns().length,
                  style: { height: `${paddingBottom}px` },
                }),
              ],
            )
          : null,
      ];
    };
  },
});

export const Row = defineComponent({
  inheritAttrs: false,
  name: "Row",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
    style: {
      default: undefined,
      type: Object as PropType<CSSProperties | undefined>,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const { row } =
        useDataGridRowContextBase() as unknown as DataGridRowContextValue<RowData>;
      const { slots: variantSlots } =
        useDataGridContextBase() as unknown as DataGridContextValue<RowData>;

      return h(
        Table.Row as ArkPart,
        {
          ...attrs,
          "aria-expanded": row.getCanExpand() ? row.getIsExpanded() : undefined,
          class: variantSlots.row({ class: props.class }),
          "data-depth": row.depth,
          "data-expanded": row.getIsExpanded() ? "true" : undefined,
          "data-grouped": row.getIsGrouped() ? "true" : undefined,
          "data-part": "row",
          "data-scope": "data-grid",
          "data-selected": row.getIsSelected() || undefined,
          "data-state": row.getIsSelected() ? "selected" : undefined,
          style: props.style,
        },
        () => slots.default?.(),
      );
    };
  },
});

export const Cell = defineComponent({
  inheritAttrs: false,
  name: "Cell",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
    columnId: {
      default: undefined,
      type: String as PropType<string | undefined>,
    },
    style: {
      default: undefined,
      type: Object as PropType<CSSProperties | undefined>,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const { table } =
        useDataGridContextBase() as unknown as DataGridContextValue<RowData>;
      const { row } =
        useDataGridRowContextBase() as unknown as DataGridRowContextValue<RowData>;
      const sizingEnabled = Boolean(table.options.enableColumnResizing);

      if (props.columnId) {
        const cell = row
          .getVisibleCells()
          .find((item) => item.column.id === props.columnId);

        if (!cell) {
          return null;
        }

        return h(
          Table.Cell as ArkPart,
          {
            ...attrs,
            class: props.class,
            "data-part": "cell",
            "data-scope": "data-grid",
            style: {
              ...columnSizeStyle(cell.column, sizingEnabled),
              ...props.style,
            },
          },
          () => slots.default?.() ?? renderDataGridCell(cell),
        );
      }

      return row.getVisibleCells().map((cell) =>
        h(
          Table.Cell as ArkPart,
          {
            ...attrs,
            class: props.class,
            "data-part": "cell",
            "data-scope": "data-grid",
            key: cell.id,
            style: {
              ...columnSizeStyle(cell.column, sizingEnabled),
              ...props.style,
            },
          },
          () => renderDataGridCell(cell),
        ),
      );
    };
  },
});

export const Empty = defineComponent({
  inheritAttrs: false,
  name: "Empty",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
    colSpan: {
      default: undefined,
      type: Number as PropType<number | undefined>,
    },
  },
  setup(props, { attrs, slots }) {
    const { m } = useLocale();

    return () => {
      const { slots: variantSlots, table } =
        useDataGridContextBase() as unknown as DataGridContextValue<RowData>;
      const span = props.colSpan ?? table.getAllColumns().length;

      return h(
        Table.Row as ArkPart,
        {
          ...attrs,
          class: props.class,
          "data-part": "empty",
          "data-scope": "data-grid",
        },
        () =>
          h(
            Table.Cell as ArkPart,
            { class: variantSlots.empty(), colSpan: span },
            () => slots.default?.() ?? m("dataGrid.empty"),
          ),
      );
    };
  },
});

export const Toolbar = defineComponent({
  inheritAttrs: false,
  name: "Toolbar",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const { slots: variantSlots } =
        useDataGridContextBase() as unknown as DataGridContextValue<RowData>;

      return h(
        "div" as ArkPart,
        {
          ...attrs,
          class: cn(variantSlots.toolbar(), props.class),
          "data-part": "toolbar",
          "data-scope": "data-grid",
        },
        () => slots.default?.(),
      );
    };
  },
});

export const Footer = defineComponent({
  inheritAttrs: false,
  name: "Footer",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const { slots: variantSlots } =
        useDataGridContextBase() as unknown as DataGridContextValue<RowData>;

      return h(
        "div" as ArkPart,
        {
          ...attrs,
          class: cn(variantSlots.footer(), props.class),
          "data-part": "footer",
          "data-scope": "data-grid",
        },
        () => slots.default?.(),
      );
    };
  },
});
// #endregion

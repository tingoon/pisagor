import type { DataTableBodyContract } from "@pisagor/contracts";
import { type DataTableRecipe, dataTableRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type {
  Cell as TableCell,
  HeaderGroup as TableHeaderGroup,
  Row as TableRow,
  RowData,
  TableOptions,
  Table as TableType,
} from "@tanstack/vue-table";
import { useTable } from "@tanstack/vue-table";
import {
  computed,
  defineComponent,
  h,
  type PropType,
  type VNodeChild,
} from "vue";
import { Table } from "../table";
import { type ClassValue, createContext } from "../../internal";
import {
  type DataTableFeatures,
  dataTableFeatures,
} from "./data-table.features";

type ArkPart = Parameters<typeof h>[0];

// #region Types
interface DataTableContextValue<TData extends RowData> {
  slots: DataTableRecipe;
  table: TableType<DataTableFeatures, TData>;
}

interface DataTableHeaderGroupContextValue<TData extends RowData> {
  headerGroup: TableHeaderGroup<DataTableFeatures, TData>;
}

interface DataTableRowContextValue<TData extends RowData> {
  row: TableRow<DataTableFeatures, TData>;
}

/** @typeParam TData - Row shape passed to `columns` and `data`. */
export type DataTableProps<TData extends RowData = RowData> = {
  class?: unknown;
  /**
   * TanStack Table features. Defaults to the DataTable feature preset.
   *
   * @defaultValue dataTableFeatures
   */
  features?: DataTableFeatures;
} & Omit<TableOptions<DataTableFeatures, TData>, "features">;

interface DataTableBodyProps extends DataTableBodyContract {
  empty?: VNodeChild;
}
// #endregion

// #region Context + Hooks
const [provideDataTableContext, useDataTableContextBase] =
  createContext("DataTable")<DataTableContextValue<RowData>>();

const [provideDataTableHeaderGroupContext, useDataTableHeaderGroupContextBase] =
  createContext("DataTableHeaderGroup")<
    DataTableHeaderGroupContextValue<RowData>
  >();

const [provideDataTableRowContext, useDataTableRowContextBase] =
  createContext("Row")<DataTableRowContextValue<RowData>>();

/**
 * Returns the TanStack Table instance from the nearest DataTable context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The table instance for the current row model.
 */
export function useDataTable<TData extends RowData>() {
  return useDataTableContextBase() as unknown as DataTableContextValue<TData>["table"];
}

/**
 * Returns the header group from the nearest DataTable.Header context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The active header group.
 */
export function useDataTableHeaderGroup<TData extends RowData>() {
  return useDataTableHeaderGroupContextBase() as unknown as DataTableHeaderGroupContextValue<TData>;
}

/**
 * Returns the row from the nearest DataTable.Row context.
 *
 * @typeParam TData - Row shape for the table context.
 * @returns The active table row.
 */
export function useDataTableRow<TData extends RowData>() {
  return useDataTableRowContextBase() as unknown as TableRow<
    DataTableFeatures,
    TData
  >;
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
export function renderDataTableCell<TData extends RowData>(
  cell: TableCell<DataTableFeatures, TData, unknown>,
): VNodeChild {
  if (cell.getIsPlaceholder()) {
    return null;
  }

  return flexRender(cell.column.columnDef.cell, cell.getContext());
}

export type { TableCell, TableHeaderGroup, TableRow, TableType };
// #endregion

// #region Parts
export const Root = defineComponent({
  inheritAttrs: false,
  name: "Root",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
    recipe: {
      default: dataTableRecipe,
      type: Function as PropType<typeof dataTableRecipe>,
    },
  },
  setup(props, { attrs, slots }) {
    const options = new Proxy(
      {},
      {
        get(_target, key: string) {
          switch (key) {
            case "data":
              return (attrs.data as RowData[] | undefined) ?? [];
            case "features":
              return (
                (attrs.features as DataTableFeatures | undefined) ??
                dataTableFeatures
              );
            default:
              return (attrs as Record<string, unknown>)[key];
          }
        },
        getOwnPropertyDescriptor() {
          return { configurable: true, enumerable: true };
        },
        has(_target, key: string) {
          return key in attrs || key === "data" || key === "features";
        },
        ownKeys() {
          return Array.from(
            new Set([...Reflect.ownKeys(attrs), "data", "features"]),
          );
        },
      },
    ) as TableOptions<DataTableFeatures, RowData>;

    const table = useTable(options);
    const variantSlots = props.recipe();
    const contextValue = computed<DataTableContextValue<RowData>>(() => ({
      slots: variantSlots,
      table,
    }));

    provideDataTableContext(contextValue);

    return () =>
      h(
        "div" as ArkPart,
        {
          class: cn(variantSlots.base(), props.class),
          "data-part": "root",
          "data-scope": "data-table",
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
        useDataTableContextBase() as unknown as DataTableContextValue<RowData>;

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
      type: Object as PropType<TableHeaderGroup<DataTableFeatures, RowData>>,
    },
  },
  setup(props, { slots }) {
    provideDataTableHeaderGroupContext(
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
          "data-scope": "data-table",
        },
        () => slots.default?.(),
      );
  },
});

export const Head = defineComponent({
  inheritAttrs: false,
  name: "Head",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
    columnId: {
      default: undefined,
      type: String as PropType<string | undefined>,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const { headerGroup } = useDataTableHeaderGroup<RowData>();

      const renderHeader = (
        header: TableHeaderGroup<DataTableFeatures, RowData>["headers"][number],
      ) =>
        h(
          Table.Head as ArkPart,
          {
            ...attrs,
            class: props.class,
            "data-part": "head",
            "data-scope": "data-table",
            key: header.id,
          },
          () =>
            slots.default
              ? slots.default()
              : flexRender(header.column.columnDef.header, header.getContext()),
        );

      if (props.columnId) {
        const header = headerGroup.headers.find(
          (item) => item.column.id === props.columnId,
        );

        return header ? renderHeader(header) : null;
      }

      return headerGroup.headers.map((header) => renderHeader(header));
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
        DataTableBodyProps["empty"]
      >,
    },
  },
  setup(props, { slots }) {
    return () => {
      const { table } =
        useDataTableContextBase() as unknown as DataTableContextValue<RowData>;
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

const RowProvider = defineComponent({
  inheritAttrs: false,
  name: "RowProvider",
  props: {
    row: {
      required: true,
      type: Object as PropType<TableRow<DataTableFeatures, RowData>>,
    },
  },
  setup(props, { slots }) {
    provideDataTableRowContext(computed(() => ({ row: props.row })));

    return () => slots.default?.();
  },
});

export const Row = defineComponent({
  inheritAttrs: false,
  name: "Row",
  props: {
    class: { type: [String, Object, Array] as PropType<ClassValue> },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const { row } =
        useDataTableRowContextBase() as unknown as DataTableRowContextValue<RowData>;

      return h(
        Table.Row as ArkPart,
        {
          ...attrs,
          "aria-selected": row.getIsSelected(),
          class: props.class,
          "data-part": "row",
          "data-scope": "data-table",
          "data-state": row.getIsSelected() ? "selected" : undefined,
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
  },
  setup(props, { attrs, slots }) {
    return () => {
      const { row } =
        useDataTableRowContextBase() as unknown as DataTableRowContextValue<RowData>;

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
            "data-scope": "data-table",
          },
          () => slots.default?.() ?? renderDataTableCell(cell),
        );
      }

      return row.getVisibleCells().map((cell) =>
        h(
          Table.Cell as ArkPart,
          {
            ...attrs,
            class: props.class,
            "data-part": "cell",
            "data-scope": "data-table",
            key: cell.id,
          },
          () => renderDataTableCell(cell),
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
    return () => {
      const { slots: variantSlots, table } =
        useDataTableContextBase() as unknown as DataTableContextValue<RowData>;
      const span = props.colSpan ?? table.getAllColumns().length;

      return h(
        Table.Row as ArkPart,
        {
          ...attrs,
          class: props.class,
          "data-part": "empty",
          "data-scope": "data-table",
        },
        () =>
          h(
            Table.Cell as ArkPart,
            { class: variantSlots.empty(), colSpan: span },
            () =>
              slots.default?.() ??
              "No results. Try a different search or clear filters.",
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
        useDataTableContextBase() as unknown as DataTableContextValue<RowData>;

      return h(
        "div" as ArkPart,
        {
          ...attrs,
          class: cn(variantSlots.toolbar(), props.class),
          "data-part": "toolbar",
          "data-scope": "data-table",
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
        useDataTableContextBase() as unknown as DataTableContextValue<RowData>;

      return h(
        "div" as ArkPart,
        {
          ...attrs,
          class: cn(variantSlots.footer(), props.class),
          "data-part": "footer",
          "data-scope": "data-table",
        },
        () => slots.default?.(),
      );
    };
  },
});
// #endregion

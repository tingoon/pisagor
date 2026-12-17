import type { TableRootContract } from "@pisagor/contracts";
import { tableRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef } from "react";

import { createSlotContext } from "../internal";

// #region Context
const { Context: TableStylesContext, withContext } = createSlotContext({
  name: "Table",
  recipe: tableRecipe,
});
// #endregion

// #region Types
export interface TableProps
  extends ComponentPropsWithRef<"table">, TableRootContract {
  /**
   * The variant of the table.
   *
   * @defaultValue "plain"
   */
  variant?: "plain" | "striped";
  /**
   * Whether the table rows are hoverable.
   *
   * @defaultValue true
   */
  isHoverable?: boolean;
}

export type TableHeaderProps = ComponentPropsWithRef<"thead">;
export type TableBodyProps = ComponentPropsWithRef<"tbody">;
export type TableFooterProps = ComponentPropsWithRef<"tfoot">;
export type TableRowProps = ComponentPropsWithRef<"tr">;
export type TableHeadProps = ComponentPropsWithRef<"th">;
export type TableCellProps = ComponentPropsWithRef<"td">;
export type TableCaptionProps = ComponentPropsWithRef<"caption">;
// #endregion

// #region Anatomy
export function TableRoot({
  size = "md",
  variant = "plain",
  isHoverable = true,
  recipe = tableRecipe,
  className,
  ...rest
}: TableProps) {
  const slots = recipe({ size });

  return (
    <TableStylesContext value={{ slots, variants: {} as never }}>
      <div className={slots.wrapper()} data-part="wrapper" data-scope="table">
        <table
          {...rest}
          className={slots.root({ className })}
          data-hoverable={isHoverable}
          data-part="root"
          data-scope="table"
          data-variant={variant}
        />
      </div>
    </TableStylesContext>
  );
}

export const TableHeader = withContext("thead", "header");
export const TableBody = withContext("tbody", "body");
export const TableFooter = withContext("tfoot", "footer");
export const TableRow = withContext("tr", "row");
export const TableHead = withContext("th", "head");
export const TableCell = withContext("td", "cell");
export const TableCaption = withContext("caption", "caption");
// #endregion

// #region Display Names
TableRoot.displayName = "Table";
// #endregion

export const Table = Object.assign(TableRoot, {
  Body: TableBody,
  Caption: TableCaption,
  Cell: TableCell,
  Footer: TableFooter,
  Head: TableHead,
  Header: TableHeader,
  Row: TableRow,
});

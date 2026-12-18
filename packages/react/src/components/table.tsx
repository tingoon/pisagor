import type { TableRootContract } from "@pisagor/contracts";
import { tableRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef } from "react";

import { createSlotContext } from "../utils";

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

  /**
   * Style recipe override.
   *
   * @defaultValue tableRecipe
   */
  recipe?: typeof tableRecipe;
}

// #region Anatomy
const { Context: TableStylesContext, withContext } = createSlotContext({
  name: "Table",
  recipe: tableRecipe,
});

function Root({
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
      <div className={slots.wrapper()} data-table-wrapper="">
        <table
          {...rest}
          className={slots.root({ className })}
          data-hoverable={isHoverable}
          data-table-root=""
          data-variant={variant}
        />
      </div>
    </TableStylesContext>
  );
}

const Header = withContext("thead", "header");
const Body = withContext("tbody", "body");
const Footer = withContext("tfoot", "footer");
const Row = withContext("tr", "row");
const Head = withContext("th", "head");
const Cell = withContext("td", "cell");
const Caption = withContext("caption", "caption");
// #endregion

// #region Display Names
Root.displayName = "Table";
// #endregion

export const Table = Object.assign(Root, {
  Body,
  Caption,
  Cell,
  Footer,
  Head,
  Header,
  Row,
});

import type { TableRootContract } from "@pisagor/contracts";
import { tableRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { createMemo, splitProps } from "solid-js";
import { createSlotContext } from "../internal";

export type TableFooterProps = ComponentProps<"tfoot">;
export type TableHeaderProps = ComponentProps<"thead">;
// #region Anatomy
const { Context: TableStylesContext, withContext } = createSlotContext({
  name: "Table",
  recipe: tableRecipe,
});
// #endregion

export interface TableProps extends ComponentProps<"table">, TableRootContract {
  variant?: "plain" | "striped";
  isHoverable?: boolean;

  /**
   * Style recipe override.
   *
   * @defaultValue tableRecipe
   */
  recipe?: typeof tableRecipe;
}

export type TableBodyProps = ComponentProps<"tbody">;
export type TableRowProps = ComponentProps<"tr">;
export type TableHeadProps = ComponentProps<"th">;
export type TableCellProps = ComponentProps<"td">;
export type TableCaptionProps = ComponentProps<"caption">;

function Root(props: TableProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "variant",
    "isHoverable",
    "recipe",
    "size",
    "class",
  ]);

  const slots = createMemo(() =>
    (local.recipe ?? tableRecipe)({ size: local.size ?? "md" }),
  );

  return (
    <TableStylesContext
      value={{
        get slots() {
          return slots();
        },
        variants: {},
      }}
    >
      <div class={slots().wrapper()} data-table-wrapper="">
        <table
          {...rest}
          class={slots().base({ class: local.class })}
          data-hoverable={local.isHoverable ?? true}
          data-table-root=""
          data-variant={local.variant ?? "plain"}
        />
      </div>
    </TableStylesContext>
  );
}

const Header: Component<TableHeaderProps> = withContext("thead", {
  name: "Header",
});

const Body: Component<TableBodyProps> = withContext("tbody", {
  name: "Body",
});

const Footer: Component<TableFooterProps> = withContext("tfoot", {
  name: "Footer",
});

const Row: Component<TableRowProps> = withContext("tr", {
  name: "Row",
});

const Head: Component<TableHeadProps> = withContext("th", {
  name: "Head",
});

const Cell: Component<TableCellProps> = withContext("td", {
  name: "Cell",
});

const Caption: Component<TableCaptionProps> = withContext("caption", {
  name: "Caption",
});

export const Table = Object.assign(Root, {
  Body,
  Caption,
  Cell,
  Footer,
  Head,
  Header,
  Row,
});

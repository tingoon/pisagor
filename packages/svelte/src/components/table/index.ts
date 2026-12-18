import Body from "./table-body.svelte";
import Caption from "./table-caption.svelte";
import Cell from "./table-cell.svelte";
import Footer from "./table-footer.svelte";
import Head from "./table-head.svelte";
import Header from "./table-header.svelte";
import Root from "./table-root.svelte";
import Row from "./table-row.svelte";

export const Table = Object.assign(Root, {
  Body,
  Caption,
  Cell,
  Footer,
  Head,
  Header,
  Row,
});

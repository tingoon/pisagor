import Ellipsis from "./breadcrumb-ellipsis.svelte";
import Item from "./breadcrumb-item.svelte";
import Link from "./breadcrumb-link.svelte";
import List from "./breadcrumb-list.svelte";
import Page from "./breadcrumb-page.svelte";
import Root from "./breadcrumb-root.svelte";
import Separator from "./breadcrumb-separator.svelte";
import BreadcrumbShorthand from "./breadcrumb-shorthand.svelte";

export const Breadcrumb = Object.assign(BreadcrumbShorthand, {
  Ellipsis,
  Item,
  Link,
  List,
  Page,
  Root,
  Separator,
});

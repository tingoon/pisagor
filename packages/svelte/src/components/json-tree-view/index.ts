import JsonTreeViewShorthand from "./json-tree-view.svelte";
import Root from "./json-tree-view-root.svelte";
import Tree from "./json-tree-view-tree.svelte";

export type { JsonTreeViewTreeProps } from "@ark-ui/svelte";

export const JsonTreeView = Object.assign(JsonTreeViewShorthand, {
  Root,
  Tree,
});

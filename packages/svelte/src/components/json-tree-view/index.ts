import TreeView from "./json-tree-view.svelte";
import TreeViewRoot from "./json-tree-view-root.svelte";
import TreeViewTree from "./json-tree-view-tree.svelte";
export type { JsonTreeViewTreeProps } from "@ark-ui/svelte";

export const JsonTreeView = Object.assign(JsonTreeViewShorthand, {
  Root: TreeViewRoot,
  Tree: TreeViewTree,
});

import { TreeView as TreeViewPrimitive } from "@ark-ui/svelte";
import TreeViewShorthand from "./tree-view.svelte";
import Branch from "./tree-view-branch.svelte";
import BranchContent from "./tree-view-branch-content.svelte";
import BranchControl from "./tree-view-branch-control.svelte";
import BranchIndentGuide from "./tree-view-branch-indent-guide.svelte";
import BranchIndicator from "./tree-view-branch-indicator.svelte";
import BranchText from "./tree-view-branch-text.svelte";
import BranchTrigger from "./tree-view-branch-trigger.svelte";
import Item from "./tree-view-item.svelte";
import ItemText from "./tree-view-item-text.svelte";
import Label from "./tree-view-label.svelte";
import NodeCheckbox from "./tree-view-node-checkbox.svelte";
import NodeProvider from "./tree-view-node-provider.svelte";
import NodeRenameInput from "./tree-view-node-rename-input.svelte";
import Root from "./tree-view-root.svelte";
import Tree from "./tree-view-tree.svelte";

export type { TreeCollection, TreeNodeType } from "./create-tree-collection";
export {
  createFileIcons,
  createTreeCollection,
} from "./create-tree-collection";

export type {
  TreeViewBranchContentProps,
  TreeViewBranchControlProps,
  TreeViewBranchIndentGuideProps,
  TreeViewBranchIndicatorProps,
  TreeViewBranchProps,
  TreeViewBranchTextProps,
  TreeViewBranchTriggerProps,
  TreeViewItemProps,
  TreeViewItemTextProps,
  TreeViewLabelProps,
  TreeViewNodeCheckboxIndicatorProps,
  TreeViewNodeCheckboxProps,
  TreeViewNodeRenameInputProps,
  TreeViewTreeProps,
} from "@ark-ui/svelte";

export const TreeView = Object.assign(TreeViewShorthand, {
  Branch,
  BranchContent,
  BranchControl,
  BranchIndentGuide,
  BranchIndicator,
  BranchText,
  BranchTrigger,
  Context: TreeViewPrimitive.Context,
  Item,
  ItemText,
  Label,
  NodeCheckbox,
  NodeCheckboxIndicator: TreeViewPrimitive.NodeCheckboxIndicator,
  NodeContext: TreeViewPrimitive.NodeContext,
  NodeProvider,
  NodeRenameInput,
  Root,
  Tree,
});

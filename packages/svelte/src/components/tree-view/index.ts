import { TreeView as TreeViewPrimitive } from "@ark-ui/svelte";
import View from "./tree-view.svelte";
import ViewBranch from "./tree-view-branch.svelte";
import ViewBranchContent from "./tree-view-branch-content.svelte";
import ViewBranchControl from "./tree-view-branch-control.svelte";
import ViewBranchIndentGuide from "./tree-view-branch-indent-guide.svelte";
import ViewBranchIndicator from "./tree-view-branch-indicator.svelte";
import ViewBranchText from "./tree-view-branch-text.svelte";
import ViewBranchTrigger from "./tree-view-branch-trigger.svelte";
import ViewItem from "./tree-view-item.svelte";
import ViewItemText from "./tree-view-item-text.svelte";
import ViewLabel from "./tree-view-label.svelte";
import ViewNodeCheckbox from "./tree-view-node-checkbox.svelte";
import ViewNodeProvider from "./tree-view-node-provider.svelte";
import ViewNodeRenameInput from "./tree-view-node-rename-input.svelte";
import ViewRoot from "./tree-view-root.svelte";
import ViewTree from "./tree-view-tree.svelte";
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
  Branch: ViewBranch,
  BranchContent: ViewBranchContent,
  BranchControl: ViewBranchControl,
  BranchIndentGuide: ViewBranchIndentGuide,
  BranchIndicator: ViewBranchIndicator,
  BranchText: ViewBranchText,
  BranchTrigger: ViewBranchTrigger,
  Context: TreeViewPrimitive,
  Item: ViewItem,
  ItemText: ViewItemText,
  Label: ViewLabel,
  NodeCheckbox: ViewNodeCheckbox,
  NodeCheckboxIndicator: TreeViewPrimitive,
  NodeContext: TreeViewPrimitive,
  NodeProvider: ViewNodeProvider,
  NodeRenameInput: ViewNodeRenameInput,
  Root: ViewRoot,
  Tree: ViewTree,
});

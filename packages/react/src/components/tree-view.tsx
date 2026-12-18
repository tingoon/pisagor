import {
  TreeView as ArkTreeView,
  useTreeViewNodeContext,
} from "@ark-ui/react/tree-view";
import { createTreeCollection as arkCreateTreeCollection } from "@ark-ui/react/collection";
import type { TreeCollection as ArkTreeCollection } from "@ark-ui/react/collection";
import {
  CaretRightIcon,
  CheckIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
  MinusIcon,
} from "@phosphor-icons/react";
import type { TreeViewContract } from "@pisagor/contracts";
import {
  formControlToggleRecipe,
  treeViewBranchRecipe,
  treeViewItemRecipe,
  treeViewRecipe,
} from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type {
  ComponentProps,
  ComponentPropsWithRef,
  JSX,
  ReactNode,
} from "react";
import { use } from "react";
import { createSlotContext } from "../utils";
import { useFormControlSurface } from "./surface/use-form-control-surface";

export interface TreeNodeType<T = unknown> {
  children?: TreeNodeType<T>[] | undefined;
  expandedIcon?: JSX.ElementType | null;
  icon?: JSX.ElementType | null;
  id: string;
  name: string;
}

export type TreeCollection = ArkTreeCollection;

export type TreeViewNodeGroupProps = ArkTreeView.NodeGroupProps;

export type TreeViewNodeProps = ArkTreeView.NodeProps;

export type NodeProviderProps<T extends TreeNodeType = TreeNodeType> =
  ArkTreeView.NodeProviderProps<T>;

// #region Anatomy
const { withContext, withProvider, useSlots } = createSlotContext({
  name: "TreeView",
  recipe: treeViewRecipe,
});

const { withContext: withBranchContext, withProvider: withBranchProvider } =
  createSlotContext({
    name: "TreeView",
    recipe: treeViewBranchRecipe,
  });

const { Context: TreeViewItemStylesContext, withProvider: withItemProvider } =
  createSlotContext({
    name: "TreeView",
    recipe: treeViewItemRecipe,
  });

/** Item styles when inside a leaf `Node`, default item styles otherwise. */
function useItemSlots() {
  const item = use(TreeViewItemStylesContext);

  return item?.slots ?? treeViewItemRecipe();
}

export const createTreeCollection = <T extends TreeNodeType>(
  options: Parameters<typeof arkCreateTreeCollection<T>>[0],
) =>
  arkCreateTreeCollection<T>({
    nodeToString: (node) => node.name,
    nodeToValue: (node) => node.id,
    ...options,
  });

type CreateFileIconsArgs = Record<`.${string}`, JSX.ElementType | null>;

export const createFileIcons = (args: CreateFileIconsArgs) => ({ ...args });

const Root = withProvider(
  ArkTreeView.Root,
  "root",
) as ArkTreeView.RootComponent;

export type TreeViewRootProps<T extends TreeNodeType = TreeNodeType> = Omit<
  ComponentProps<typeof Root>,
  "collection"
> &
  Pick<ArkTreeView.RootProps<T>, "collection">;

const Label = withContext(ArkTreeView.Label, "label");

const Tree = withContext(ArkTreeView.Tree, "tree");

const NodeProvider = <T extends TreeNodeType>(props: NodeProviderProps<T>) => (
  <ArkTreeView.NodeProvider {...props} />
);

const NodeGroup = withBranchProvider(ArkTreeView.NodeGroup, {
  slot: "nodeGroup",
  name: "NodeGroup",
});

const NodeBase = withItemProvider(ArkTreeView.Node, {
  slot: "node",
  name: "Node",
});

/** Node row; shares the row (`control`) styles from the root recipe. */
function Node({ className, ...props }: TreeViewNodeProps) {
  const slots = useSlots();

  return <NodeBase {...props} className={slots.control({ className })} />;
}

const Cell = withContext(ArkTreeView.Cell, "cell");

const NodeExpandTrigger = withBranchContext(ArkTreeView.NodeExpandTrigger, {
  slot: "nodeExpandTrigger",
  name: "NodeExpandTrigger",
});

const NodeIndicator = withBranchContext(ArkTreeView.NodeIndicator, {
  slot: "nodeIndicator",
  name: "NodeIndicator",
});

const NodeText = withBranchContext(ArkTreeView.NodeText, {
  slot: "nodeText",
  name: "NodeText",
});

const NodeGroupContent = withBranchContext(ArkTreeView.NodeGroupContent, {
  slot: "nodeGroupContent",
  name: "NodeGroupContent",
});

const IndentGuide = withBranchContext(ArkTreeView.IndentGuide, "indentGuide");

/** Node checkbox; render checked / indeterminate `NodeIndicator`s inside. */
function NodeCheckbox({ className, ...props }: ArkTreeView.NodeCheckboxProps) {
  const slots = useItemSlots();
  const surfaceVariant = useFormControlSurface();

  return (
    <ArkTreeView.NodeCheckbox
      {...props}
      className={cn(
        formControlToggleRecipe({ surfaceVariant }),
        slots.checkbox(),
        className,
      )}
    />
  );
}

/** Rename input; styled by the item recipe `renameInput` slot. */
function NodeRenameInput({
  className,
  ...props
}: ArkTreeView.NodeRenameInputProps) {
  const slots = useItemSlots();

  return (
    <ArkTreeView.NodeRenameInput
      {...props}
      className={slots.renameInput({ className })}
    />
  );
}
// #endregion

// #region Shorthand
const getFileExtension = (file: string) => {
  const name = file.includes(".")
    ? file.split(".").at(-1)?.toLowerCase()
    : null;

  return name ? `.${name}` : null;
};

function NodeIcon({
  className,
  icon: Icon,
  ...props
}: ComponentPropsWithRef<"span"> & { icon: JSX.ElementType | null }) {
  const slots = useItemSlots();

  if (!Icon) {
    return null;
  }

  return (
    <span
      {...props}
      className={slots.icon({ className })}
      data-tree-view-item-icon=""
    >
      <Icon />
    </span>
  );
}

type ShorthandOptions = Pick<
  TreeViewProps,
  | "branchClassNames"
  | "branchExpandedIcon"
  | "branchIcon"
  | "checkbox"
  | "classNames"
  | "fileIcons"
  | "itemClassNames"
  | "itemIcon"
>;

function ShorthandCheckbox({ options }: { options: ShorthandOptions }) {
  if (!options.checkbox) {
    return null;
  }

  return (
    <NodeCheckbox className={options.itemClassNames?.checkbox}>
      <NodeIndicator type="checked">
        <CheckIcon />
      </NodeIndicator>
      <NodeIndicator type="indeterminate">
        <MinusIcon />
      </NodeIndicator>
    </NodeCheckbox>
  );
}

function ShorthandNode({
  indexPath,
  node,
  options,
}: {
  indexPath: number[];
  node: TreeNodeType;
  options: ShorthandOptions;
}) {
  return (
    <NodeProvider indexPath={indexPath} node={node}>
      {node.children ? (
        <NodeGroup className={options.branchClassNames?.base}>
          <Node className={options.classNames?.control}>
            <Cell>
              <NodeExpandTrigger>
                <NodeIndicator
                  className={options.branchClassNames?.branchIndicator}
                  type="expanded"
                >
                  <CaretRightIcon />
                </NodeIndicator>
              </NodeExpandTrigger>
              <ShorthandBranchLabel node={node} options={options} />
            </Cell>
          </Node>
          <NodeGroupContent className={options.branchClassNames?.branchContent}>
            <IndentGuide className={options.branchClassNames?.indentGuide} />
            {node.children.map((child, index) => (
              <ShorthandNode
                indexPath={[...indexPath, index]}
                key={child.id}
                node={child}
                options={options}
              />
            ))}
          </NodeGroupContent>
        </NodeGroup>
      ) : (
        <Node className={options.classNames?.control}>
          <Cell>
            <ShorthandCheckbox options={options} />
            <ShorthandItemLabel node={node} options={options} />
          </Cell>
        </Node>
      )}
    </NodeProvider>
  );
}

function ShorthandBranchLabel({
  node,
  options,
}: {
  node: TreeNodeType;
  options: ShorthandOptions;
}) {
  const { expanded, renaming } = useTreeViewNodeContext();

  if (renaming) {
    return <NodeRenameInput className={options.itemClassNames?.renameInput} />;
  }

  const icon = expanded
    ? node.expandedIcon !== undefined
      ? node.expandedIcon
      : options.branchExpandedIcon !== undefined
        ? options.branchExpandedIcon
        : FolderOpenIcon
    : node.icon !== undefined
      ? node.icon
      : options.branchIcon !== undefined
        ? options.branchIcon
        : FolderIcon;

  return (
    <NodeText className={options.branchClassNames?.branchText}>
      <ShorthandCheckbox options={options} />
      <NodeIcon className={options.itemClassNames?.icon} icon={icon} />
      {node.name}
    </NodeText>
  );
}

function ShorthandItemLabel({
  node,
  options,
}: {
  node: TreeNodeType;
  options: ShorthandOptions;
}) {
  const { renaming, value } = useTreeViewNodeContext();
  const extension = getFileExtension(value);
  const icon =
    node.icon !== undefined
      ? node.icon
      : ((extension ? options.fileIcons?.[extension] : undefined) ??
        options.itemIcon ??
        FileIcon);

  return (
    <>
      <NodeIcon className={options.itemClassNames?.icon} icon={icon} />
      {renaming ? (
        <NodeRenameInput className={options.itemClassNames?.renameInput} />
      ) : (
        <NodeText className={options.itemClassNames?.title}>
          {node.name}
        </NodeText>
      )}
    </>
  );
}

export interface TreeViewProps<T extends TreeNodeType = TreeNodeType>
  extends Omit<TreeViewRootProps<T>, "children">, TreeViewContract {
  /**
   * Default folder icon (`null` hides it). A node's own `icon` wins.
   *
   * @defaultValue FolderIcon
   */
  branchIcon?: JSX.ElementType | null;
  /**
   * Default open-folder icon (`null` hides it). A node's own `expandedIcon`
   * wins.
   *
   * @defaultValue FolderOpenIcon
   */
  branchExpandedIcon?: JSX.ElementType | null;
  /**
   * Whether to render a checkbox per node (use with `checkedValue`).
   *
   * @defaultValue false
   */
  checkbox?: boolean;
  /** Icons by file extension (see `createFileIcons`). */
  fileIcons?: Record<string, JSX.ElementType | null>;
  /**
   * Default file icon. A node's own `icon` or a `fileIcons` match wins.
   *
   * @defaultValue FileIcon
   */
  itemIcon?: JSX.ElementType;
  /** Visible label rendered above the tree. */
  label?: ReactNode;
}

function TreeViewShorthand<T extends TreeNodeType = TreeNodeType>({
  branchClassNames,
  branchExpandedIcon,
  branchIcon,
  checkbox = false,
  classNames,
  fileIcons,
  itemClassNames,
  itemIcon,
  label,
  ...rest
}: TreeViewProps<T>) {
  const options: ShorthandOptions = {
    branchClassNames,
    branchExpandedIcon,
    branchIcon,
    checkbox,
    classNames,
    fileIcons,
    itemClassNames,
    itemIcon,
  };

  return (
    <Root {...(rest as unknown as ComponentProps<typeof Root>)}>
      {label ? <Label>{label}</Label> : null}
      <Tree>
        {rest.collection.rootNode.children?.map((node, index) => (
          <ShorthandNode
            indexPath={[index]}
            key={node.id}
            node={node}
            options={options}
          />
        ))}
      </Tree>
    </Root>
  );
}
// #endregion

// #region Display Names
Node.displayName = "TreeView.Node";
NodeCheckbox.displayName = "TreeView.NodeCheckbox";
NodeProvider.displayName = "TreeView.NodeProvider";
NodeRenameInput.displayName = "TreeView.NodeRenameInput";
TreeViewShorthand.displayName = "TreeView";
// #endregion

export const TreeView = Object.assign(TreeViewShorthand, {
  Cell,
  Context: ArkTreeView.Context,
  IndentGuide,
  Label,
  Node,
  NodeCheckbox,
  NodeContext: ArkTreeView.NodeContext,
  NodeExpandTrigger,
  NodeGroup,
  NodeGroupContent,
  NodeIndicator,
  NodeProvider,
  NodeRenameInput,
  NodeText,
  Root,
  Tree,
});

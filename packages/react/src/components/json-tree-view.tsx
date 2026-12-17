import { JsonTreeView as ArkJsonTreeView } from "@ark-ui/react/json-tree-view";
import type {
  JsonTreeViewRootProps as JsonTreeViewRootPrimitiveProps,
  JsonTreeViewTreeProps,
} from "@ark-ui/react/json-tree-view";
import { CaretRightIcon } from "@phosphor-icons/react";
import type {
  JsonTreeViewContract,
  JsonTreeViewRootContract,
} from "@pisagor/contracts";
import { jsonTreeViewRecipe } from "@pisagor/recipes";

import type { FunctionComponent } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "JsonTreeView",
  recipe: jsonTreeViewRecipe,
});
// #endregion

// #region Types
export type JsonTreeViewRootProps = JsonTreeViewRootPrimitiveProps &
  JsonTreeViewRootContract &
  JsonTreeViewContract;

export interface JsonTreeViewProps extends Omit<
  JsonTreeViewRootProps,
  "children"
> {
  renderValue?: JsonTreeViewTreeProps["renderValue"];
  /** Extra props forwarded to the json tree view tree element */
  treeProps?: Omit<
    JsonTreeViewTreeProps,
    "arrow" | "className" | "renderValue"
  >;
}
// #endregion

// #region Anatomy
const JsonTreeViewRoot = withProvider(
  ArkJsonTreeView.Root,
  "root",
) as FunctionComponent<JsonTreeViewRootProps>;

const JsonTreeViewTree = withContext(ArkJsonTreeView.Tree, "tree");
// #endregion

// #region Closed
function JsonTreeViewShorthand({
  renderValue,
  treeProps,
  className,
  classNames,
  ...rest
}: JsonTreeViewProps) {
  return (
    <JsonTreeViewRoot {...rest} className={className}>
      <JsonTreeViewTree
        {...treeProps}
        arrow={<CaretRightIcon />}
        className={classNames?.tree}
        renderValue={renderValue}
      />
    </JsonTreeViewRoot>
  );
}
// #endregion

export type { JsonTreeViewTreeProps } from "@ark-ui/react/json-tree-view";

export const JsonTreeView = Object.assign(JsonTreeViewShorthand, {
  Root: JsonTreeViewRoot,
  Tree: JsonTreeViewTree,
});

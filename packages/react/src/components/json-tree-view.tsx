import { JsonTreeView as ArkJsonTreeView } from "@ark-ui/react/json-tree-view";
import { CaretRightIcon } from "@phosphor-icons/react";
import { jsonTreeViewRecipe } from "@pisagor/recipes";

import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "JsonTreeView",
  recipe: jsonTreeViewRecipe,
});

const Root = withProvider(ArkJsonTreeView.Root, "root");

const Tree = withContext(ArkJsonTreeView.Tree, "tree");
// #endregion

// #region Closed
export interface JsonTreeViewProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  renderValue?: ArkJsonTreeView.TreeProps["renderValue"];
  /** Extra props forwarded to the json tree view tree element */
  treeProps?: Omit<
    ArkJsonTreeView.TreeProps,
    "arrow" | "className" | "renderValue"
  >;
}

function JsonTreeViewShorthand({
  renderValue,
  treeProps,
  className,
  ...rest
}: JsonTreeViewProps) {
  return (
    <Root {...rest} className={className}>
      <Tree
        {...treeProps}
        arrow={<CaretRightIcon />}
        renderValue={renderValue}
      />
    </Root>
  );
}
// #endregion

export const JsonTreeView = Object.assign(JsonTreeViewShorthand, {
  Root,
  Tree,
});

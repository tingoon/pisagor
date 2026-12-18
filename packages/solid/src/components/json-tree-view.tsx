import {
  JsonTreeView as JsonTreeViewPrimitive,
  type JsonTreeViewRootProps as JsonTreeViewRootPrimitiveProps,
  type JsonTreeViewTreeProps,
} from "@ark-ui/solid";
import type {
  JsonTreeViewContract,
  JsonTreeViewRootContract,
} from "@pisagor/contracts";
import { jsonTreeViewRecipe } from "@pisagor/recipes";
import type { Component, JSX, ComponentProps } from "solid-js";
import { splitProps } from "solid-js";
import { CaretRightIcon, createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "JsonTreeView",
  recipe: jsonTreeViewRecipe,
});
// #endregion

export type JsonTreeViewRootProps = JsonTreeViewRootPrimitiveProps &
  JsonTreeViewRootContract;

const Root: Component<JsonTreeViewRootProps> = withProvider<
  ComponentProps<typeof JsonTreeViewPrimitive.Root>
>(JsonTreeViewPrimitive.Root, { name: "Root" });

const Tree: Component<JsonTreeViewTreeProps> = withContext<
  ComponentProps<typeof JsonTreeViewPrimitive.Tree>
>(JsonTreeViewPrimitive.Tree, { name: "Tree" });

export interface JsonTreeViewProps
  extends Omit<JsonTreeViewRootProps, "children">, JsonTreeViewContract {
  renderValue?: JsonTreeViewTreeProps["renderValue"];
  treeProps?: Omit<JsonTreeViewTreeProps, "arrow" | "class" | "renderValue">;
}

function JsonTreeViewShorthand(props: JsonTreeViewProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "renderValue",
    "treeProps",
    "class",
    "classNames",
  ]);

  return (
    <Root {...rest} class={local.class}>
      <Tree
        {...local.treeProps}
        arrow={<CaretRightIcon />}
        class={local.classNames?.tree}
        renderValue={local.renderValue}
      />
    </Root>
  );
}

export type { JsonTreeViewTreeProps } from "@ark-ui/solid";

export const JsonTreeView = Object.assign(JsonTreeViewShorthand, {
  Root,
  Tree,
});

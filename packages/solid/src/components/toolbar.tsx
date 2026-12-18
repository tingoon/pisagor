import { ark, type HTMLArkProps } from "@ark-ui/solid";
import type { ToolbarContract, ToolbarRootContract } from "@pisagor/contracts";
import { toolbarRecipe } from "@pisagor/recipes";
import { handleRovingFocusKeyDown } from "@pisagor/utils";
import type { Component, ComponentProps, JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import { createSlotContext } from "../internal";

export type ToolbarDescriptionProps = ComponentProps<"p">;
// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Toolbar",
  recipe: toolbarRecipe,
});
// #endregion

export type ToolbarTitleProps = HTMLArkProps<"h2">;
export type ToolbarActionsProps = ComponentProps<"div">;
type ToolbarHeadingProps = ComponentProps<"div">;

export type ToolbarRootProps = ComponentProps<"div"> & ToolbarRootContract;

const Root: Component<ToolbarRootProps> = withProvider<
  ComponentProps<"div"> & ToolbarRootContract
>("div", { name: "Root" });

const Heading: Component<ToolbarHeadingProps> = withContext<
  ComponentProps<"div">
>("div", { name: "Heading" });

const Title: Component<ToolbarTitleProps> = withContext<
  ComponentProps<typeof ark.h2>
>(ark.h2, {
  name: "Title",
});

const Description: Component<ToolbarDescriptionProps> = withContext<
  ComponentProps<"p">
>("p", { name: "Description" });

const Actions: Component<ToolbarActionsProps> = withContext<
  ComponentProps<"div">
>("div", {
  defaultProps: {
    "aria-orientation": "horizontal",
    onKeyDown: handleRovingFocusKeyDown,
    role: "toolbar",
  },
  name: "Actions",
});

export interface ToolbarProps
  extends Omit<ToolbarRootProps, "children" | "title">, ToolbarContract {
  actions?: JSX.Element;
  description?: JSX.Element;
  title?: JSX.Element;
  actionsProps?: Omit<ToolbarActionsProps, "children" | "class">;
  descriptionProps?: Omit<ToolbarDescriptionProps, "children" | "class">;
  titleProps?: Omit<ToolbarTitleProps, "children" | "class">;
}

function ToolbarShorthand(props: ToolbarProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "actions",
    "actionsProps",
    "description",
    "descriptionProps",
    "title",
    "titleProps",
    "class",
    "classNames",
  ]);

  return (
    <Root {...rest} class={local.class}>
      <Show when={local.title !== undefined || local.description !== undefined}>
        <Heading class={local.classNames?.heading}>
          <Show when={local.title !== undefined}>
            <Title {...local.titleProps} class={local.classNames?.title}>
              {local.title}
            </Title>
          </Show>
          <Show when={local.description !== undefined}>
            <Description
              {...local.descriptionProps}
              class={local.classNames?.description}
            >
              {local.description}
            </Description>
          </Show>
        </Heading>
      </Show>
      <Show when={local.actions !== undefined}>
        <Actions {...local.actionsProps} class={local.classNames?.actions}>
          {local.actions}
        </Actions>
      </Show>
    </Root>
  );
}

export const Toolbar = Object.assign(ToolbarShorthand, {
  Actions,
  Description,
  Heading,
  Root,
  Title,
});

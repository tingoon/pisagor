import { ark, type HTMLArkProps } from "@ark-ui/solid";
import type {
  EmptyStateContract,
  EmptyStateRootContract,
} from "@pisagor/contracts";
import { emptyStateRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import { createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "EmptyState",
  recipe: emptyStateRecipe,
});
// #endregion

// #region Types
export type EmptyStateDescriptionProps = ComponentProps<"p">;
export type EmptyStateMediaProps = ComponentProps<"div">;
export type EmptyStateRootProps = HTMLArkProps<"div"> & EmptyStateRootContract;
export type EmptyStateTitleProps = HTMLArkProps<"h3">;
export type EmptyStateActionsProps = ComponentProps<"div">;
const Root: Component<EmptyStateRootProps> = withProvider<
  ComponentProps<typeof ark.div> & EmptyStateRootContract
>(ark.div, { name: "Root" });

const Media = withContext<ComponentProps<"div">>("div", {
  name: "Media",
});

const Title = withContext<ComponentProps<typeof ark.h3>>(ark.h3, {
  name: "Title",
});

const Description = withContext<ComponentProps<"p">>("p", {
  name: "Description",
});

const Actions = withContext<ComponentProps<"div">>("div", {
  name: "Actions",
});
// #endregion

// #region Shorthand
export interface EmptyStateProps
  extends Omit<EmptyStateRootProps, "children" | "title">, EmptyStateContract {
  actions?: JSX.Element;
  description?: JSX.Element;
  media?: JSX.Element;
  title?: JSX.Element;
  /** Extra props forwarded to the actions element */
  actionsProps?: Omit<EmptyStateActionsProps, "children" | "class">;
  /** Extra props forwarded to the description element */
  descriptionProps?: Omit<EmptyStateDescriptionProps, "children" | "class">;
  /** Extra props forwarded to the media element */
  mediaProps?: Omit<EmptyStateMediaProps, "children" | "class">;
  /** Extra props forwarded to the title element */
  titleProps?: Omit<EmptyStateTitleProps, "children" | "class">;
}

function EmptyStateShorthand(props: EmptyStateProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "actions",
    "actionsProps",
    "description",
    "descriptionProps",
    "media",
    "mediaProps",
    "title",
    "titleProps",
    "classNames",
  ]);

  return (
    <Root {...rest}>
      <Show when={local.media !== undefined}>
        <Media {...local.mediaProps} class={local.classNames?.media}>
          {local.media}
        </Media>
      </Show>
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
      <Show when={local.actions !== undefined}>
        <Actions {...local.actionsProps} class={local.classNames?.actions}>
          {local.actions}
        </Actions>
      </Show>
    </Root>
  );
}
// #endregion

export const EmptyState = Object.assign(EmptyStateShorthand, {
  Actions,
  Description,
  Media,
  Root,
  Title,
});

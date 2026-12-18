import type { EmptyStateContract } from "@pisagor/contracts";
import { emptyStateRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "EmptyState",
  recipe: emptyStateRecipe,
});

const Root = withProvider("div", "root");

const Media = withContext("div", "media");

const Title = withContext("h3", "title");

const Description = withContext("p", "description");

const Actions = withContext("div", "actions");
// #endregion

// #region Shorthand
export interface EmptyStateProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "title" | "classNames">,
    EmptyStateContract {
  actions?: ReactNode;
  description?: ReactNode;
  media?: ReactNode;
  title?: ReactNode;
  /** Extra props forwarded to the actions element */
  actionsProps?: Omit<ComponentProps<typeof Actions>, "children" | "className">;
  /** Extra props forwarded to the description element */
  descriptionProps?: Omit<
    ComponentProps<typeof Description>,
    "children" | "className"
  >;
  /** Extra props forwarded to the media element */
  mediaProps?: Omit<ComponentProps<typeof Media>, "children" | "className">;
  /** Extra props forwarded to the title element */
  titleProps?: Omit<ComponentProps<typeof Title>, "children" | "className">;
}

function EmptyStateShorthand({
  actions,
  actionsProps,
  description,
  descriptionProps,
  media,
  mediaProps,
  title,
  titleProps,
  className,
  ...rest
}: EmptyStateProps) {
  return (
    <Root {...rest} className={className}>
      {media !== undefined && <Media {...mediaProps}>{media}</Media>}

      {title !== undefined && <Title {...titleProps}>{title}</Title>}

      {description !== undefined && (
        <Description {...descriptionProps}>{description}</Description>
      )}

      {actions !== undefined && <Actions {...actionsProps}>{actions}</Actions>}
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

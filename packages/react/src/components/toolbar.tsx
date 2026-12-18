import type { ToolbarContract } from "@pisagor/contracts";
import { toolbarRecipe } from "@pisagor/recipes";
import { handleRovingFocusKeyDown } from "@pisagor/utils";
import type { ComponentProps, KeyboardEvent, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Toolbar",
  recipe: toolbarRecipe,
});

const Root = withProvider("div", "root");

const Heading = withContext("div", "heading");

const Title = withContext("h2", "title");

const Description = withContext("p", "description");

const Actions = withContext("div", {
  slot: "actions",
  defaultProps: {
    "aria-orientation": "horizontal",
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) =>
      handleRovingFocusKeyDown(event.nativeEvent),
    role: "toolbar",
  },
});
// #endregion

// #region Shorthand
export interface ToolbarProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "title" | "classNames">,
    ToolbarContract {
  actions?: ReactNode;
  description?: ReactNode;
  title?: ReactNode;
  /** Extra props forwarded to the actions element */
  actionsProps?: Omit<ComponentProps<typeof Actions>, "children" | "className">;
  /** Extra props forwarded to the description element */
  descriptionProps?: Omit<
    ComponentProps<typeof Description>,
    "children" | "className"
  >;
  /** Extra props forwarded to the title element */
  titleProps?: Omit<ComponentProps<typeof Title>, "children" | "className">;
}

function ToolbarShorthand({
  actions,
  actionsProps,
  description,
  descriptionProps,
  title,
  titleProps,
  className,
  ...rest
}: ToolbarProps) {
  const hasHeading = title !== undefined || description !== undefined;

  return (
    <Root {...rest} className={className}>
      {hasHeading && (
        <Heading>
          {title !== undefined && <Title {...titleProps}>{title}</Title>}

          {description !== undefined && (
            <Description {...descriptionProps}>{description}</Description>
          )}
        </Heading>
      )}

      {actions !== undefined && <Actions {...actionsProps}>{actions}</Actions>}
    </Root>
  );
}
// #endregion

export const Toolbar = Object.assign(ToolbarShorthand, {
  Actions,
  Description,
  Heading,
  Root,
  Title,
});

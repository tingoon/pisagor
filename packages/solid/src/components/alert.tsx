import type { AlertContract, AlertRootContract } from "@pisagor/contracts";
import { alertRecipe } from "@pisagor/recipes";
import type { ComponentProps, JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import {
  CheckCircleIcon,
  InfoIcon,
  WarningCircleIcon,
  WarningIcon,
} from "../internal";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Alert",
  recipe: alertRecipe,
});

const Root = withProvider<ComponentProps<"div"> & AlertRootContract>("div", {
  name: "Root",
});

const Title = withContext<ComponentProps<"div">>("div", {
  name: "Title",
});

const Description = withContext<ComponentProps<"div">>("div", {
  name: "Description",
});

const Action = withContext<ComponentProps<"div">>("div", {
  name: "Action",
});
// #endregion

// #region Shorthand
function defaultAlertIcon(variant: string | null | undefined): JSX.Element {
  switch (variant) {
    case "destructive":
      return <WarningCircleIcon />;
    case "info":
      return <InfoIcon />;
    case "success":
      return <CheckCircleIcon />;
    case "warning":
      return <WarningIcon />;
    default:
      return null;
  }
}

export interface AlertProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "title">,
    AlertContract {
  action?: JSX.Element;
  description?: JSX.Element;
  icon?: JSX.Element;
  title?: JSX.Element;
  /** Extra props forwarded to the alert action element */
  actionProps?: Omit<ComponentProps<typeof Action>, "children" | "class">;
  /** Extra props forwarded to the alert description element */
  descriptionProps?: Omit<
    ComponentProps<typeof Description>,
    "children" | "class"
  >;
  /** Extra props forwarded to the alert title element */
  titleProps?: Omit<ComponentProps<typeof Title>, "children" | "class">;
}

export function AlertShorthand(props: AlertProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "action",
    "actionProps",
    "description",
    "descriptionProps",
    "icon",
    "title",
    "titleProps",
  ]);

  return (
    <Root {...rest}>
      {"icon" in local ? local.icon : defaultAlertIcon(props.variant)}
      <Show when={local.title !== undefined}>
        <Title {...local.titleProps}>{local.title}</Title>
      </Show>
      <Show when={local.description !== undefined}>
        <Description {...local.descriptionProps}>
          {local.description}
        </Description>
      </Show>
      <Show when={local.action !== undefined}>
        <Action {...local.actionProps}>{local.action}</Action>
      </Show>
    </Root>
  );
}
// #endregion

export const Alert = Object.assign(AlertShorthand, {
  Action,
  Description,
  Root,
  Title,
});

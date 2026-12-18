import {
  CheckCircleIcon,
  InfoIcon,
  WarningCircleIcon,
  WarningIcon,
} from "@phosphor-icons/react";
import type { AlertContract } from "@pisagor/contracts";
import { alertRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Alert",
  recipe: alertRecipe,
});

const Root = withProvider("div", "root");

const Title = withContext("div", "title");

const Description = withContext("div", "description");

const Action = withContext("div", "action");
// #endregion

// #region Shorthand
const DEFAULT_ICONS: Record<string, ReactNode> = {
  destructive: <WarningCircleIcon />,
  info: <InfoIcon />,
  success: <CheckCircleIcon />,
  warning: <WarningIcon />,
};

export interface AlertProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "title" | "classNames">,
    AlertContract {
  action?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  title?: ReactNode;
  /** Extra props forwarded to the alert action element */
  actionProps?: Omit<ComponentProps<typeof Action>, "children" | "className">;
  /** Extra props forwarded to the alert description element */
  descriptionProps?: Omit<
    ComponentProps<typeof Description>,
    "children" | "className"
  >;
  /** Extra props forwarded to the alert title element */
  titleProps?: Omit<ComponentProps<typeof Title>, "children" | "className">;
}

function AlertShorthand({
  variant,
  action,
  actionProps,
  description,
  descriptionProps,
  icon,
  title,
  titleProps,
  className,
  ...rest
}: AlertProps) {
  return (
    <Root {...rest} className={className} variant={variant}>
      {icon === undefined ? DEFAULT_ICONS[variant ?? "default"] : icon}

      {title !== undefined && <Title {...titleProps}>{title}</Title>}

      {description !== undefined && (
        <Description {...descriptionProps}>{description}</Description>
      )}

      {action !== undefined && <Action {...actionProps}>{action}</Action>}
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

import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from "@phosphor-icons/react";
import type { StatContract, StatTrendRootContract } from "@pisagor/contracts";
import { statRecipe, statTrendRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";
import { useLocale, type MessageKey } from "./provider/context";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Stat",
  recipe: statRecipe,
});

const Root = withProvider("div", "root");

const Label = withContext("div", "label");

const Value = withContext("div", "value");

const Description = withContext("p", "description");

const TREND_ICONS = {
  down: <ArrowDownIcon aria-hidden />,
  neutral: <MinusIcon aria-hidden />,
  up: <ArrowUpIcon aria-hidden />,
};

export interface StatTrendOwnProps {
  icon?: ReactNode;

  /**
   * Style recipe override.
   *
   * @defaultValue statTrendRecipe
   */
  recipe?: typeof statTrendRecipe;
}

function Trend({
  trend = "neutral",
  icon,
  recipe = statTrendRecipe,
  children,
  className,
  ...rest
}: ComponentProps<"div"> & StatTrendRootContract & StatTrendOwnProps) {
  const { m } = useLocale();

  return (
    <div
      {...rest}
      className={recipe({ className, trend })}
      data-stat-trend=""
      data-trend={trend}
    >
      {icon === undefined ? TREND_ICONS[trend] : icon}
      <span className="sr-only">{m(`stat.trend.${trend}` as MessageKey)}</span>
      {children}
    </div>
  );
}
// #endregion

// #region Shorthand
export interface StatProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "classNames">,
    StatContract {
  description?: ReactNode;
  label?: ReactNode;
  trend?: ReactNode;
  value?: ReactNode;
  /** Extra props forwarded to the description element */
  descriptionProps?: Omit<
    ComponentProps<typeof Description>,
    "children" | "className"
  >;
  /** Extra props forwarded to the label element */
  labelProps?: Omit<ComponentProps<typeof Label>, "children" | "className">;
  /** Extra props forwarded to the trend element */
  trendProps?: Omit<ComponentProps<typeof Trend>, "children" | "className">;
  /** Extra props forwarded to the value element */
  valueProps?: Omit<ComponentProps<typeof Value>, "children" | "className">;
}

function StatShorthand({
  variant,
  value,
  description,
  descriptionProps,
  label,
  labelProps,
  trend,
  trendProps,
  valueProps,
  className,
  ...rest
}: StatProps) {
  return (
    <Root {...rest} className={className} variant={variant}>
      {label !== undefined && <Label {...labelProps}>{label}</Label>}

      {value !== undefined && <Value {...valueProps}>{value}</Value>}

      {description !== undefined && (
        <Description {...descriptionProps}>{description}</Description>
      )}

      {trend !== undefined && <Trend {...trendProps}>{trend}</Trend>}
    </Root>
  );
}

Trend.displayName = "Stat.Trend";
// #endregion

export const Stat = Object.assign(StatShorthand, {
  Description,
  Label,
  Root,
  Trend,
  Value,
});

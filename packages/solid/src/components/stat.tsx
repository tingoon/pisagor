import type {
  StatContract,
  StatRootContract,
  StatTrendRootContract,
} from "@pisagor/contracts";
import { statRecipe, statTrendRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  MinusIcon,
  createSlotContext,
} from "../internal";
import { type MessageKey, useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Stat",
  recipe: statRecipe,
});
// #endregion

// #region Types
export type StatDescriptionProps = ComponentProps<"p">;
export type StatLabelProps = ComponentProps<"div">;
export type StatRootProps = ComponentProps<"div"> & StatRootContract;
export type StatValueProps = ComponentProps<"div"> & {
  recipe?: typeof statTrendRecipe;
};
export type StatTrendProps = ComponentProps<"div"> &
  StatTrendRootContract & {
    icon?: JSX.Element;
  };
const Root: Component<StatRootProps> = withProvider<
  ComponentProps<"div"> & StatRootContract
>("div", { name: "Root" });

const Label = withContext<ComponentProps<"div">>("div", {
  name: "Label",
});

const Value = withContext<ComponentProps<"div">>("div", {
  name: "Value",
});

const Description = withContext<ComponentProps<"p">>("p", {
  name: "Description",
});

/** Leaf with its own recipe (`trend` variant stays on the part). */
function Trend(props: StatTrendProps): JSX.Element {
  const { m } = useLocale();
  const [local, rest] = splitProps(props, [
    "trend",
    "recipe",
    "class",
    "icon",
    "children",
  ]);
  const trend = () => local.trend ?? "neutral";

  return (
    <div
      {...rest}
      class={(local.recipe ?? statTrendRecipe)({
        class: local.class,
        trend: trend(),
      })}
      data-stat-trend=""
      data-trend={trend()}
    >
      {"icon" in local ? (
        local.icon
      ) : trend() === "up" ? (
        <ArrowUpIcon aria-hidden />
      ) : trend() === "down" ? (
        <ArrowDownIcon aria-hidden />
      ) : (
        <MinusIcon aria-hidden />
      )}
      <span class="sr-only">{m(`stat.trend.${trend()}` as MessageKey)}</span>
      {local.children}
    </div>
  );
}
// #endregion

// #region Shorthand
export interface StatProps
  extends Omit<StatRootProps, "children">, StatContract {
  description?: JSX.Element;
  label?: JSX.Element;
  trend?: JSX.Element;
  value?: JSX.Element;
  descriptionProps?: Omit<StatDescriptionProps, "children" | "class">;
  labelProps?: Omit<StatLabelProps, "children" | "class">;
  trendProps?: Omit<StatTrendProps, "children" | "class">;
  valueProps?: Omit<StatValueProps, "children" | "class">;
}

function StatShorthand(props: StatProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "value",
    "description",
    "descriptionProps",
    "label",
    "labelProps",
    "trend",
    "trendProps",
    "valueProps",
    "classNames",
  ]);

  return (
    <Root {...rest}>
      <Show when={local.label !== undefined}>
        <Label {...local.labelProps} class={local.classNames?.label}>
          {local.label}
        </Label>
      </Show>
      <Show when={local.value !== undefined}>
        <Value {...local.valueProps} class={local.classNames?.value}>
          {local.value}
        </Value>
      </Show>
      <Show when={local.description !== undefined}>
        <Description
          {...local.descriptionProps}
          class={local.classNames?.description}
        >
          {local.description}
        </Description>
      </Show>
      <Show when={local.trend !== undefined}>
        <Trend {...local.trendProps}>{local.trend}</Trend>
      </Show>
    </Root>
  );
}
// #endregion

export const Stat = Object.assign(StatShorthand, {
  Description,
  Label,
  Root,
  Trend,
  Value,
});

import { Progress as ProgressPrimitive } from "@ark-ui/solid";
import type {
  ProgressRangeProps,
  ProgressRootProps as ProgressRootPrimitiveProps,
  ProgressTrackProps,
  ProgressValueTextProps,
} from "@ark-ui/solid";
import type {
  ProgressContract,
  ProgressRootContract,
} from "@pisagor/contracts";
import { progressRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import { createSlotContext } from "../internal";
import { Field } from "./field";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Progress",
  recipe: progressRecipe,
});
// #endregion

type ProgressHeaderProps = ComponentProps<"div">;

type ProgressRootProps = Omit<ProgressRootPrimitiveProps, "value"> &
  ProgressRootContract & {
    value?: number | null;
  };

export interface ProgressProps
  extends Omit<ProgressRootProps, "children">, ProgressContract {
  indeterminate?: boolean;
  isValueVisible?: boolean;
  value?: number;
  children?: JSX.Element;
  label?: JSX.Element;
  rangeProps?: Omit<ProgressRangeProps, "children" | "class">;
  trackProps?: Omit<ProgressTrackProps, "children" | "class">;
  valueProps?: Omit<ProgressValueTextProps, "children" | "class">;
}

const Root: Component<ProgressRootProps> = withProvider<
  ComponentProps<typeof ProgressPrimitive.Root> & ProgressRootContract
>(ProgressPrimitive.Root, { name: "Root" });

const Header: Component<ProgressHeaderProps> = withContext<
  ComponentProps<"div">
>("div", {
  name: "Header",
});

const ValueText: Component<ProgressValueTextProps> = withContext<
  ComponentProps<typeof ProgressPrimitive.ValueText>
>(ProgressPrimitive.ValueText, { name: "ValueText" });

const Track: Component<ProgressTrackProps> = withContext<
  ComponentProps<typeof ProgressPrimitive.Track>
>(ProgressPrimitive.Track, { name: "Track" });

const Range: Component<ProgressRangeProps> = withContext<
  ComponentProps<typeof ProgressPrimitive.Range>
>(ProgressPrimitive.Range, { name: "Range" });

export function Progress(props: ProgressProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "orientation",
    "indeterminate",
    "isValueVisible",
    "defaultValue",
    "value",
    "children",
    "label",
    "rangeProps",
    "trackProps",
    "valueProps",
    "class",
    "classNames",
  ]);

  const showHeader = () => Boolean(local.label || local.isValueVisible);

  return (
    <Root
      {...rest}
      class={local.class}
      defaultValue={local.defaultValue ?? 0}
      orientation={local.orientation ?? "horizontal"}
      value={local.indeterminate ? null : local.value}
    >
      <Show when={showHeader()}>
        <Header class={local.classNames?.header}>
          <Show when={local.label}>
            <Field.Label>{local.label}</Field.Label>
          </Show>
          <Show when={local.isValueVisible}>
            <Field.Label
              asChild={(labelProps) => (
                <ValueText
                  {...labelProps()}
                  {...local.valueProps}
                  class={local.classNames?.valueText}
                />
              )}
            />
          </Show>
        </Header>
      </Show>
      {local.children}
      <Track {...local.trackProps} class={local.classNames?.track}>
        <Range {...local.rangeProps} class={local.classNames?.range} />
      </Track>
    </Root>
  );
}

export type {
  ProgressRangeProps,
  ProgressTrackProps,
  ProgressValueTextProps,
} from "@ark-ui/solid";

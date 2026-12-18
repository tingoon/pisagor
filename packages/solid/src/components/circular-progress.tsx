import {
  Progress as ProgressPrimitive,
  useProgress,
  useProgressContext,
} from "@ark-ui/solid";
import type {
  ProgressRootProps,
  ProgressRootProviderProps,
  ProgressValueTextProps,
  UseProgressReturn,
} from "@ark-ui/solid";
import { circularProgressRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import { createSlotContext } from "../internal";
import type {
  CircularProgressContract,
  CircularProgressRootContract,
} from "@pisagor/contracts";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "CircularProgress",
  recipe: circularProgressRecipe,
});
// #endregion

type CircularProgressTrackProps = ComponentProps<"svg">;
type CircularProgressValueTextProps = ProgressValueTextProps;

type CircularProgressRootProps = ProgressRootProviderProps;

export interface CircularProgressProps
  extends
    Omit<ProgressRootProps, "children">,
    CircularProgressRootContract,
    CircularProgressContract {
  size?: number;
  thickness?: number;
  indeterminate?: boolean;
  isValueVisible?: boolean;
  children?: JSX.Element;
  trackProps?: Omit<
    CircularProgressTrackProps,
    "class" | "height" | "viewBox" | "width"
  >;
  valueProps?: Omit<CircularProgressValueTextProps, "children" | "class">;
}

interface CircularProgressTrackPartProps {
  size?: number;
  thickness?: number;
  class?: string;
  rangeClassName?: string;
  trackProps?: Omit<
    CircularProgressTrackProps,
    "class" | "height" | "viewBox" | "width"
  >;
}

const Root: Component<CircularProgressRootProps> = withProvider<
  ComponentProps<typeof ProgressPrimitive.RootProvider>
>(ProgressPrimitive.RootProvider, { name: "Root" });

/**
 * Progressbar semantics for the root. Ark only exposes them on `Track` /
 * `Circle`, which the hand-drawn ring does not render.
 */
function getProgressbarProps(progress: ReturnType<UseProgressReturn>) {
  if (progress.indeterminate) return { role: "progressbar" } as const;

  return {
    "aria-valuemax": progress.max,
    "aria-valuemin": progress.min,
    "aria-valuenow": progress.value ?? undefined,
    "aria-valuetext": progress.valueAsString,
    role: "progressbar",
  } as const;
}

const ValueWrapper = withContext<ComponentProps<"span">>("span", {
  name: "ValueWrapper",
});

const ValueText: Component<CircularProgressValueTextProps> = withContext<
  ComponentProps<typeof ProgressPrimitive.ValueText>
>(ProgressPrimitive.ValueText, { name: "ValueText" });

function Track(props: CircularProgressTrackPartProps): JSX.Element {
  const styles = useStyles();
  const progress = useProgressContext();
  const size = () => props.size ?? 32;
  const thickness = () => props.thickness ?? 4;
  const radius = () => size() / 2 - thickness() / 2;
  const circumference = () => 2 * Math.PI * radius();
  const api = () => progress();
  const range = () => Math.max(api().max - api().min, 1);
  const normalizedValue = () => {
    const value = api().value;

    return value == null
      ? api().min
      : Math.min(Math.max(value, api().min), api().max);
  };
  const percent = () => (normalizedValue() - api().min) / range();
  const dashOffset = () => circumference() * (1 - percent());

  return (
    <svg
      {...props.trackProps}
      aria-hidden="true"
      class={styles.slots.track({ class: props.class })}
      data-circular-progress-circle=""
      height={size()}
      viewBox={`0 0 ${size()} ${size()}`}
      width={size()}
    >
      <circle
        cx={size() / 2}
        cy={size() / 2}
        data-circular-progress-track-bg=""
        r={radius()}
        stroke-width={thickness()}
      />
      <circle
        class={styles.slots.range({ class: props.rangeClassName })}
        cx={size() / 2}
        cy={size() / 2}
        data-circular-progress-range=""
        r={radius()}
        stroke-dasharray={String(circumference())}
        stroke-dashoffset={String(
          api().value == null ? circumference() * 0.7 : dashOffset(),
        )}
        stroke-linecap="round"
        stroke-width={thickness()}
      />
    </svg>
  );
}

export function CircularProgress(props: CircularProgressProps): JSX.Element {
  const [local, machine, rest] = splitProps(
    props,
    [
      "size",
      "indeterminate",
      "isValueVisible",
      "children",
      "thickness",
      "trackProps",
      "valueProps",
      "class",
      "classNames",
    ],
    [
      "defaultValue",
      "formatOptions",
      "id",
      "ids",
      "locale",
      "max",
      "min",
      "onValueChange",
      "orientation",
      "translations",
      "value",
    ],
  );
  const progress = useProgress(() => ({
    ...machine,
    value: local.indeterminate ? null : machine.value,
  }));

  return (
    <Root
      {...rest}
      {...getProgressbarProps(progress())}
      class={local.class}
      value={progress}
    >
      <Show when={local.isValueVisible}>
        <ValueWrapper class={local.classNames?.valueWrapper}>
          <ValueText
            {...local.valueProps}
            class={local.classNames?.valueText}
          />
        </ValueWrapper>
      </Show>
      {local.children}
      <Track
        class={local.classNames?.track}
        rangeClassName={local.classNames?.range}
        size={local.size ?? 32}
        thickness={local.thickness ?? 4}
        trackProps={local.trackProps}
      />
    </Root>
  );
}

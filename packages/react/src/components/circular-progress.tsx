import {
  Progress as ArkProgress,
  useProgress,
  useProgressContext,
} from "@ark-ui/react/progress";
import type { UseProgressReturn } from "@ark-ui/react/progress";
import type { CircularProgressRootContract } from "@pisagor/contracts";
import { circularProgressRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { useClassNames, useSlots, withContext, withProvider } =
  createSlotContext({
    name: "CircularProgress",
    recipe: circularProgressRecipe,
  });

const Root = withProvider(ArkProgress.RootProvider, "root");

/**
 * Progressbar semantics for the root. Ark only exposes them on `Track` /
 * `Circle`, which the hand-drawn ring does not render.
 */
function getProgressbarProps(progress: UseProgressReturn) {
  if (progress.indeterminate) return { role: "progressbar" } as const;

  return {
    "aria-valuemax": progress.max,
    "aria-valuemin": progress.min,
    "aria-valuenow": progress.value ?? undefined,
    "aria-valuetext": progress.valueAsString,
    role: "progressbar",
  } as const;
}

const ValueWrapper = withContext("span", "valueWrapper");

const ValueText = withContext(ArkProgress.ValueText, "valueText");

interface CircularProgressTrackPartProps {
  size?: number;
  thickness?: number;
  className?: string;
  rangeClassName?: string;
  trackProps?: Omit<
    ComponentProps<"svg">,
    "className" | "height" | "viewBox" | "width"
  >;
}

function Track({
  size = 32,
  rangeClassName,
  thickness = 4,
  trackProps,
  className,
}: CircularProgressTrackPartProps) {
  const classNames = useClassNames();
  const slots = useSlots();
  const { max, min, value } = useProgressContext();

  const radius = size / 2 - thickness / 2;
  const circumference = 2 * Math.PI * radius;
  const range = Math.max(max - min, 1);
  const normalizedValue =
    value == null ? min : Math.min(Math.max(value, min), max);
  const percent = (normalizedValue - min) / range;
  const dashOffset = circumference * (1 - percent);

  return (
    <svg
      {...trackProps}
      aria-hidden="true"
      className={slots.track({ className })}
      data-circular-progress-circle=""
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      width={size}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        data-circular-progress-track-bg=""
        r={radius}
        strokeWidth={thickness}
      />
      <circle
        className={slots.range({
          className: [classNames?.range, rangeClassName],
        })}
        cx={size / 2}
        cy={size / 2}
        data-circular-progress-range=""
        r={radius}
        strokeDasharray={circumference}
        strokeDashoffset={value == null ? circumference * 0.7 : dashOffset}
        strokeLinecap="round"
        strokeWidth={thickness}
      />
    </svg>
  );
}
// #endregion

export interface CircularProgressProps
  extends
    Omit<ArkProgress.RootProps, "children">,
    CircularProgressRootContract {
  /**
   * Visual size preset for the progress circle.
   *
   * @defaultValue 32
   */
  size?: number;
  /**
   * Stroke thickness in pixels.
   *
   * @defaultValue 4
   */
  thickness?: number;
  /**
   * Whether to show indeterminate progress.
   *
   * @defaultValue false
   */
  indeterminate?: boolean;
  /** When true, renders the numeric value text centered inside the circle. */
  isValueVisible?: boolean;
  children?: ReactNode;
  /** Extra props forwarded to the circular progress track element */
  trackProps?: Omit<
    ComponentProps<"svg">,
    "className" | "height" | "viewBox" | "width"
  >;
  /** Extra props forwarded to the circular progress value element */
  valueProps?: Omit<ArkProgress.ValueTextProps, "children" | "className">;
}

// #region Closed
export function CircularProgress({
  size = 32,
  indeterminate = false,
  isValueVisible,
  children,
  thickness = 4,
  trackProps,
  valueProps,
  className,
  defaultValue,
  formatOptions,
  id,
  ids,
  locale,
  max,
  min,
  onValueChange,
  orientation,
  translations,
  value,
  ...rest
}: CircularProgressProps) {
  const progress = useProgress({
    defaultValue,
    formatOptions,
    id,
    ids,
    locale,
    max,
    min,
    onValueChange,
    orientation,
    translations,
    value: indeterminate ? null : value,
  });

  return (
    <Root
      {...rest}
      {...getProgressbarProps(progress)}
      className={className}
      value={progress}
    >
      {isValueVisible && (
        <ValueWrapper>
          <ValueText {...valueProps} />
        </ValueWrapper>
      )}

      {children}

      <Track size={size} thickness={thickness} trackProps={trackProps} />
    </Root>
  );
}
// #endregion

// #region Display Names
Track.displayName = "CircularProgress.Track";
CircularProgress.displayName = "CircularProgress";
// #endregion

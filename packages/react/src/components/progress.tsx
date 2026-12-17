import { Progress as ArkProgress } from "@ark-ui/react/progress";
import type {
  ProgressRangeProps,
  ProgressTrackProps,
  ProgressValueTextProps,
} from "@ark-ui/react/progress";
import type { ProgressContract } from "@pisagor/contracts";
import { progressRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Progress",
  recipe: progressRecipe,
});
// #endregion

// #region Anatomy
const ProgressRoot = withProvider(ArkProgress.Root, "root");

const ProgressHeader = withContext("div", "header");

const ProgressValueText = withContext(ArkProgress.ValueText, "valueText");

const ProgressTrack = withContext(ArkProgress.Track, "track");

const ProgressRange = withContext(ArkProgress.Range, "range");
// #endregion

// #region Types
export type ProgressRootProps = ComponentProps<typeof ProgressRoot>;

export interface ProgressProps
  extends Omit<ProgressRootProps, "children" | "value">, ProgressContract {
  /**
   * Whether to show indeterminate progress.
   *
   * @defaultValue false
   */
  indeterminate?: boolean;
  /** When true, renders the numeric value text beside the label. */
  isValueVisible?: boolean;
  /**
   * The value of the progress bar
   *
   * @defaultValue 0
   */
  value?: number;
  children?: ReactNode;
  label?: ReactNode;
  /** Extra props forwarded to the progress range element */
  rangeProps?: Omit<ProgressRangeProps, "children" | "className">;
  /** Extra props forwarded to the progress track element */
  trackProps?: Omit<ProgressTrackProps, "children" | "className">;
  /** Extra props forwarded to the progress value text element */
  valueProps?: Omit<ProgressValueTextProps, "children" | "className">;
}
// #endregion

// #region Closed
export function Progress({
  orientation = "horizontal",
  indeterminate = false,
  isValueVisible,
  defaultValue = 0,
  value,
  children,
  label,
  rangeProps,
  trackProps,
  valueProps,
  className,
  classNames,
  ...rest
}: ProgressProps) {
  const showHeader = label || isValueVisible;

  return (
    <ProgressRoot
      {...rest}
      className={className}
      defaultValue={defaultValue}
      orientation={orientation}
      value={indeterminate ? null : value}
    >
      {showHeader && (
        <ProgressHeader className={classNames?.header}>
          {label && <ArkProgress.Label>{label}</ArkProgress.Label>}
          {isValueVisible && (
            <ProgressValueText
              {...valueProps}
              className={classNames?.valueText}
            />
          )}
        </ProgressHeader>
      )}

      {children}

      <ProgressTrack {...trackProps} className={classNames?.track}>
        <ProgressRange {...rangeProps} className={classNames?.range} />
      </ProgressTrack>
    </ProgressRoot>
  );
}
// #endregion

// #region Display Names
Progress.displayName = "Progress";

// #endregion

export type {
  ProgressRangeProps,
  ProgressTrackProps,
  ProgressValueTextProps,
} from "@ark-ui/react/progress";

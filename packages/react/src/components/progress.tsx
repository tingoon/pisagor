import { Progress as ArkProgress } from "@ark-ui/react/progress";
import type { ProgressContract } from "@pisagor/contracts";
import { progressRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Progress",
  recipe: progressRecipe,
});

const Root = withProvider(ArkProgress.Root, "root");

const Header = withContext("div", "header");

const ValueText = withContext(ArkProgress.ValueText, "valueText");

const Track = withContext(ArkProgress.Track, "track");

const Range = withContext(ArkProgress.Range, "range");
// #endregion

export interface ProgressProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "value" | "classNames">,
    ProgressContract {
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
  rangeProps?: Omit<ArkProgress.RangeProps, "children" | "className">;
  /** Extra props forwarded to the progress track element */
  trackProps?: Omit<ArkProgress.TrackProps, "children" | "className">;
  /** Extra props forwarded to the progress value text element */
  valueProps?: Omit<ArkProgress.ValueTextProps, "children" | "className">;
}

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
  ...rest
}: ProgressProps) {
  const showHeader = label || isValueVisible;

  return (
    <Root
      {...rest}
      className={className}
      defaultValue={defaultValue}
      orientation={orientation}
      value={indeterminate ? null : value}
    >
      {showHeader && (
        <Header>
          {label && <ArkProgress.Label>{label}</ArkProgress.Label>}
          {isValueVisible && <ValueText {...valueProps} />}
        </Header>
      )}

      {children}

      <Track {...trackProps}>
        <Range {...rangeProps} />
      </Track>
    </Root>
  );
}
// #endregion

// #region Display Names
Progress.displayName = "Progress";

// #endregion

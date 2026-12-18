import { Slider as ArkSlider } from "@ark-ui/react/slider";
import type { SliderContract } from "@pisagor/contracts";
import { fieldRecipe, sliderRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { useMemo } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Slider",
  recipe: sliderRecipe,
});

const Root = withProvider(ArkSlider.Root, "root");

const Header = withContext("div", "header");

const ValueText = withContext(ArkSlider.ValueText, {
  slot: "valueText",
  name: "ValueText",
});

const Control = withContext(ArkSlider.Control, "control");

const Track = withContext(ArkSlider.Track, "track");

const Range = withContext(ArkSlider.Range, "range");

const Thumb = withContext(ArkSlider.Thumb, "thumb");

const MarkerGroup = withContext(ArkSlider.MarkerGroup, "markerGroup");

const Marker = withContext(ArkSlider.Marker, "marker");

const MarkerTick = withContext("span", "markerTick");

const MarkerLabel = withContext("span", "markerLabel");

function Label({ className, ...rest }: ComponentProps<typeof ArkSlider.Label>) {
  return (
    <ArkSlider.Label {...rest} className={fieldRecipe().label({ className })} />
  );
}
// #endregion

// #region Closed
export interface SliderProps
  extends
    Omit<
      ComponentProps<typeof Root>,
      "children" | "onValueChange" | "classNames"
    >,
    SliderContract {
  /**
   * The interval between markers.
   *
   * @defaultValue 1
   */
  markerInterval?: number;
  /**
   * The labels to show on the markers.
   *
   * @defaultValue [ ]
   */
  markerLabels?: string[];
  /**
   * Whether to show markers.
   *
   * @defaultValue false
   */
  showMarkers?: boolean;
  /**
   * Whether to show the current value text next to the label.
   *
   * @defaultValue false
   */
  showValue?: boolean;
  children?: ReactNode;
  label?: ReactNode;
  /**
   * Called when the slider value changes.
   *
   * @remarks
   *   Receives the numeric value array directly, not Ark UI event details.
   */
  onValueChange?: (value: number[]) => void;
  /** Extra props forwarded to the slider control element */
  controlProps?: Omit<ArkSlider.ControlProps, "children" | "className">;
  /** Extra props forwarded to the slider range element */
  rangeProps?: Omit<ArkSlider.RangeProps, "children" | "className">;
  /** Extra props forwarded to each slider thumb element */
  thumbProps?: Omit<ArkSlider.ThumbProps, "children" | "index" | "className">;
  /** Extra props forwarded to the slider track element */
  trackProps?: Omit<ArkSlider.TrackProps, "children" | "className">;
  /** Extra props forwarded to the slider value text element */
  valueTextProps?: Omit<ArkSlider.ValueTextProps, "children" | "className">;
}

function SliderShorthand({
  variant,
  defaultValue,
  max = 100,
  min = 0,
  showMarkers = false,
  showValue = false,
  tabIndex,
  value,
  children,
  controlProps,
  label,
  markerInterval = 1,
  markerLabels = [],
  rangeProps,
  thumbProps,
  trackProps,
  valueTextProps,
  onValueChange,
  className,
  ...rest
}: SliderProps) {
  const _values = useMemo(() => {
    if (Array.isArray(value)) {
      return value;
    }
    if (Array.isArray(defaultValue)) {
      return defaultValue;
    }

    // Uncontrolled default is a single thumb (zag defaults `value` to `[min]`).
    return [min];
  }, [value, defaultValue, min]);

  const handleValueChange = onValueChange
    ? (
        details: Parameters<
          NonNullable<ComponentProps<typeof Root>["onValueChange"]>
        >[0],
      ) => onValueChange(details.value)
    : undefined;

  return (
    <Root
      {...rest}
      className={className}
      defaultValue={defaultValue}
      max={max}
      min={min}
      onValueChange={handleValueChange}
      value={value}
      variant={variant}
    >
      {(label !== undefined || showValue) && (
        <Header>
          {label !== undefined && (
            <ArkSlider.Label className={fieldRecipe().label()}>
              {label}
            </ArkSlider.Label>
          )}

          {showValue && <ValueText {...valueTextProps} />}
        </Header>
      )}

      {children}

      <Control {...controlProps}>
        <Track {...trackProps}>
          <Range {...rangeProps} />
        </Track>

        {Array.from({ length: _values.length }, (_, index) => {
          const key = `slider-thumb-${index}`;

          return (
            <Thumb
              {...thumbProps}
              index={index}
              key={key}
              tabIndex={tabIndex ?? undefined}
            >
              <ArkSlider.HiddenInput />
            </Thumb>
          );
        })}
      </Control>

      {showMarkers && (
        <MarkerGroup>
          {Array.from({ length: max - min + 1 }, (_, index) => (
            <Marker
              data-interval={index % markerInterval === 0 ? undefined : ""}
              key={String(min + index)}
              value={min + index}
            >
              <MarkerTick />

              <MarkerLabel>{markerLabels?.[index] ?? min + index}</MarkerLabel>
            </Marker>
          ))}
        </MarkerGroup>
      )}
    </Root>
  );
}
// #endregion

export const Slider = Object.assign(SliderShorthand, {
  Control,
  Header,
  Label,
  Marker,
  MarkerGroup,
  MarkerLabel,
  MarkerTick,
  Range,
  Root,
  Thumb,
  Track,
  ValueText,
});

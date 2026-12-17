import {
  ColorPicker as ArkColorPicker,
  parseColor as parseColorArk,
  useColorPickerContext,
} from "@ark-ui/react/color-picker";
import { Portal } from "@ark-ui/react/portal";
import { ark } from "@ark-ui/react/factory";
import type {
  ColorPickerAreaProps as ColorPickerAreaPrimitiveProps,
  ColorPickerChannelInputProps,
  ColorPickerEyeDropperTriggerProps,
  ColorPickerRootProps as ColorPickerRootPrimitiveProps,
  ColorPickerValueChangeDetails,
} from "@ark-ui/react/color-picker";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import { useUncontrolled } from "@mantine/hooks";
import { EyedropperIcon, XIcon } from "@phosphor-icons/react";
import type {
  ColorPickerContract,
  ColorPickerRootContract,
} from "@pisagor/contracts";
import { colorPickerRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import {
  type ComponentPropsWithRef,
  type FunctionComponent,
  type ReactNode,
  useMemo,
} from "react";
import { type FormControlVariant, createSlotContext } from "../internal";
import { Button } from "./button";
import { InputGroup } from "./input-group";
import { useLocale } from "./provider/context";

// #region Context
const { withContext, withProvider, useSlots } = createSlotContext({
  name: "ColorPicker",
  recipe: colorPickerRecipe,
});
// #endregion

// #region Types
export interface ColorPickerRootProps
  extends
    Omit<
      ColorPickerRootPrimitiveProps,
      "defaultValue" | "value" | "onValueChange"
    >,
    ColorPickerRootContract {
  /**
   * The default value of the color picker when uncontrolled.
   *
   * @remarks
   *   Ignored when `value` is set.
   */
  defaultValue?: string;
  /**
   * The controlled color value.
   *
   * @remarks
   *   When set, `defaultValue` is ignored. Pair with `onValueChange` to handle
   *   updates.
   */
  value?: string;
  /** Called with the color string when the value changes. */
  onValueChange?: (value: string) => void;
}

export interface ColorPickerProps
  extends ColorPickerRootProps, ColorPickerContract {
  /** Popover content; defaults to the area, eye dropper, hue and alpha sliders. */
  children?: ReactNode;
  /**
   * Whether to show a clear button when a color is selected.
   *
   * @defaultValue false
   */
  clearable?: boolean;
  /**
   * Visual shell variant for the field input. When omitted, resolves from
   * `Surface`.
   */
  variant?: FormControlVariant;
}

export type ColorPickerClearTriggerProps = HTMLArkProps<"button">;

export interface ColorPickerAreaProps extends ColorPickerAreaPrimitiveProps {
  /** Overlay a dot grid on the area. */
  showDots?: boolean;
}

export type ColorPickerInputProps = Partial<ColorPickerChannelInputProps>;

export type ColorPickerSwatchPreviewProps = ComponentPropsWithRef<"div">;
// #endregion

// #region Anatomy
/**
 * Parses a color string into an Ark UI color object.
 *
 * @returns A parsed color value for use with ColorPicker APIs.
 */
export const parseColor = parseColorArk;

const RootBase = withProvider(ArkColorPicker.Root, "root");

/** Root with string `value` / `defaultValue` / `onValueChange`. */
function Root({
  defaultValue,
  positioning = {
    placement: "top-start",
  },
  value,
  children,
  onValueChange,
  ...rest
}: ColorPickerRootProps) {
  const [color, setColor, isControlled] = useUncontrolled({
    defaultValue,
    onChange: onValueChange,
    value,
  });

  const parsedColor = useMemo(() => {
    return color ? parseColor(color) : undefined;
  }, [color]);

  const handleValueChange = (e: ColorPickerValueChangeDetails) => {
    setColor(e.valueAsString);
  };

  return (
    <RootBase
      {...rest}
      defaultValue={!isControlled ? parsedColor : undefined}
      onValueChange={handleValueChange}
      positioning={positioning}
      value={isControlled ? parsedColor : undefined}
    >
      {children}

      <ArkColorPicker.HiddenInput />
    </RootBase>
  );
}

const Label = withContext(ArkColorPicker.Label, "label");

const Control = withContext(ArkColorPicker.Control, "control");

const Trigger = withContext(ArkColorPicker.Trigger, "trigger");

const Positioner = withContext(ArkColorPicker.Positioner, "positioner");

const Content = withContext(ArkColorPicker.Content, "content");

const View = withContext(ArkColorPicker.View, "view");

const AreaBase = withContext(ArkColorPicker.Area, "area");

function Area({ showDots = false, className, ...rest }: ColorPickerAreaProps) {
  return (
    <AreaBase
      {...rest}
      className={cn(
        {
          "after:rounded-inherit after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-on-media)_20%,transparent)_1px,transparent_1px)] after:bg-size-(--spacing(2))":
            showDots,
        },
        className,
      )}
    />
  );
}

const AreaBackground = withContext(
  ArkColorPicker.AreaBackground,
  "areaBackground",
);

const AreaThumb = withContext(ArkColorPicker.AreaThumb, "areaThumb");

const ChannelSlider = withContext(
  ArkColorPicker.ChannelSlider,
  "channelSlider",
);

const ChannelSliderLabel = withContext(ArkColorPicker.ChannelSliderLabel, {
  slot: "label",
  name: "ChannelSliderLabel",
});

const ChannelSliderTrack = withContext(
  ArkColorPicker.ChannelSliderTrack,
  "channelSliderTrack",
);

const ChannelSliderThumb = withContext(
  ArkColorPicker.ChannelSliderThumb,
  "channelSliderThumb",
);

const ChannelSliderValueText = withContext(
  ArkColorPicker.ChannelSliderValueText,
  { slot: "valueText", name: "ChannelSliderValueText" },
);

const Input = withContext(ArkColorPicker.ChannelInput, {
  slot: "channelInput",
  defaultProps: { channel: "hex" },
}) as FunctionComponent<ColorPickerInputProps>;

const TransparencyGrid = withContext(
  ArkColorPicker.TransparencyGrid,
  "transparencyGrid",
);

const EyeDropperTriggerBase = withContext(
  ArkColorPicker.EyeDropperTrigger,
  "eyeDropperTrigger",
);

/** Eye dropper trigger with a localized default `aria-label`. */
function EyeDropperTrigger(props: ColorPickerEyeDropperTriggerProps) {
  const { m } = useLocale();

  return (
    <EyeDropperTriggerBase
      aria-label={m("colorPicker.eyeDropper")}
      {...props}
    />
  );
}

const FormatSelect = withContext(ArkColorPicker.FormatSelect, "formatSelect");

const FormatTrigger = withContext(
  ArkColorPicker.FormatTrigger,
  "formatTrigger",
);

const SwatchGroup = withContext(ArkColorPicker.SwatchGroup, "swatchGroup");

const SwatchTrigger = withContext(
  ArkColorPicker.SwatchTrigger,
  "swatchTrigger",
);

const Swatch = withContext(ArkColorPicker.Swatch, "swatch");

const SwatchIndicator = withContext(
  ArkColorPicker.SwatchIndicator,
  "swatchIndicator",
);

const ValueText = withContext(ArkColorPicker.ValueText, "valueText");

const ValueSwatch = withContext(ArkColorPicker.ValueSwatch, "valueSwatch");

/**
 * Clears the color (sets it fully transparent). Not an Ark part; renders a
 * button with a localized default `aria-label`.
 */
function ClearTrigger({
  className,
  onClick,
  ...rest
}: ColorPickerClearTriggerProps) {
  const { m } = useLocale();
  const slots = useSlots();
  const api = useColorPickerContext();

  return (
    <ark.button
      aria-label={m("colorPicker.clearColor")}
      type="button"
      {...rest}
      className={slots.clearTrigger({ className })}
      data-part="clear-trigger"
      data-scope="color-picker"
      onClick={(event) => {
        api.setValue(parseColor("rgba(0, 0, 0, 0)"));
        onClick?.(event);
      }}
    />
  );
}

/** Transparency grid with the current color on top, sized for input addons. */
function SwatchPreview({ className, ...rest }: ColorPickerSwatchPreviewProps) {
  const slots = useSlots();

  return (
    <div
      {...rest}
      className={slots.inputSwatch({ className })}
      data-part="input-swatch"
      data-scope="color-picker"
    >
      <ArkColorPicker.TransparencyGrid className={slots.inputSwatchGrid()} />
      <ArkColorPicker.ValueSwatch className={slots.inputSwatchSwatch()} />
    </div>
  );
}
// #endregion

// #region Shorthand
/** Clear button addon; hidden when disabled, read-only, or already cleared. */
function ShorthandClearTrigger({ className }: { className?: string }) {
  const { m } = useLocale();
  const api = useColorPickerContext();
  const controlProps = api.getControlProps() as {
    disabled?: boolean;
    readOnly?: boolean;
  };

  if (
    controlProps.disabled ||
    controlProps.readOnly ||
    api.value.getChannelValue("alpha") === 0
  ) {
    return null;
  }

  return (
    <InputGroup.Addon align="inline-end">
      <ClearTrigger
        className={className}
        render={
          <InputGroup.Button
            aria-label={m("colorPicker.clearColor")}
            size="icon-xs"
            variant="ghost"
          >
            <XIcon />
          </InputGroup.Button>
        }
      />
    </InputGroup.Addon>
  );
}

/** Area plus eye dropper, hue and alpha sliders. */
function DefaultContent({ classNames }: Pick<ColorPickerProps, "classNames">) {
  const slots = useSlots();

  return (
    <>
      <Area className={classNames?.area}>
        <AreaBackground className={classNames?.areaBackground} />
        <AreaThumb className={classNames?.areaThumb} />
      </Area>

      <View className={classNames?.view} format="hsla">
        <div
          className={slots.channelRow({ className: classNames?.channelRow })}
        >
          <EyeDropperTrigger
            className={classNames?.eyeDropperTrigger}
            render={
              <Button size="icon-md" variant="outline">
                <EyedropperIcon />
              </Button>
            }
          />

          <div
            className={slots.channelStack({
              className: classNames?.channelStack,
            })}
          >
            {(["hue", "alpha"] as const).map((channel) => (
              <ChannelSlider
                channel={channel}
                className={classNames?.channelSlider}
                key={channel}
              >
                {channel === "alpha" && (
                  <TransparencyGrid className={classNames?.transparencyGrid} />
                )}
                <ChannelSliderTrack
                  className={classNames?.channelSliderTrack}
                />
                <ChannelSliderThumb
                  className={classNames?.channelSliderThumb}
                />
              </ChannelSlider>
            ))}
          </div>
        </div>
      </View>
    </>
  );
}

export function ColorPickerShorthand({
  children,
  classNames,
  clearable = false,
  variant,
  ...rest
}: ColorPickerProps) {
  return (
    <Root {...rest}>
      <Control className={classNames?.control}>
        <InputGroup variant={variant}>
          <Trigger
            className={classNames?.trigger}
            render={
              <InputGroup.Addon>
                <SwatchPreview className={classNames?.inputSwatch} />
              </InputGroup.Addon>
            }
          />

          <Input
            className={classNames?.channelInput}
            render={<InputGroup.Input />}
          />

          {clearable && (
            <ShorthandClearTrigger className={classNames?.clearTrigger} />
          )}
        </InputGroup>
      </Control>

      <Portal>
        <Positioner className={classNames?.positioner}>
          <Content className={classNames?.content}>
            {children ?? <DefaultContent classNames={classNames} />}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

export type {
  ColorPickerAreaBackgroundProps,
  ColorPickerAreaThumbProps,
  ColorPickerChannelInputProps,
  ColorPickerChannelSliderLabelProps,
  ColorPickerChannelSliderProps,
  ColorPickerChannelSliderThumbProps,
  ColorPickerChannelSliderTrackProps,
  ColorPickerChannelSliderValueTextProps,
  ColorPickerContentProps,
  ColorPickerControlProps,
  ColorPickerEyeDropperTriggerProps,
  ColorPickerFormatSelectProps,
  ColorPickerFormatTriggerProps,
  ColorPickerLabelProps,
  ColorPickerPositionerProps,
  ColorPickerSwatchGroupProps,
  ColorPickerSwatchIndicatorProps,
  ColorPickerSwatchProps,
  ColorPickerSwatchTriggerProps,
  ColorPickerTransparencyGridProps,
  ColorPickerTriggerProps,
  ColorPickerValueSwatchProps,
  ColorPickerValueTextProps,
  ColorPickerViewProps,
} from "@ark-ui/react/color-picker";

export const ColorPicker = Object.assign(ColorPickerShorthand, {
  Area,
  AreaBackground,
  AreaThumb,
  ChannelInput: Input,
  ChannelSlider,
  ChannelSliderLabel,
  ChannelSliderThumb,
  ChannelSliderTrack,
  ChannelSliderValueText,
  ClearTrigger,
  Content,
  Control,
  EyeDropperTrigger,
  FormatSelect,
  FormatTrigger,
  Input,
  Label,
  Positioner,
  Root,
  Swatch,
  SwatchGroup,
  SwatchIndicator,
  SwatchPreview,
  SwatchTrigger,
  TransparencyGrid,
  Trigger,
  ValueSwatch,
  ValueText,
  View,
});

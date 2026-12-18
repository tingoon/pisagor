import {
  ColorPicker as ArkColorPicker,
  parseColor as parseColorArk,
  useColorPickerContext,
} from "@ark-ui/react/color-picker";
import { Portal } from "@ark-ui/react/portal";
import { ark } from "@ark-ui/react/factory";
import type { ColorPickerValueChangeDetails } from "@ark-ui/react/color-picker";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import { useUncontrolled } from "@mantine/hooks";
import { EyedropperIcon, XIcon } from "@phosphor-icons/react";
import { colorPickerRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import {
  type ComponentProps,
  type ComponentPropsWithRef,
  type FunctionComponent,
  type ReactNode,
  useMemo,
} from "react";
import { type FormControlVariant } from "../internal";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { InputGroup } from "./input-group";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider, useClassNames, useSlots } =
  createSlotContext({
    name: "ColorPicker",
    recipe: colorPickerRecipe,
  });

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
  value,
  children,
  onValueChange,
  ...rest
}: Omit<
  ComponentProps<typeof RootBase>,
  "defaultValue" | "value" | "onValueChange"
> & {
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
}) {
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
      value={isControlled ? parsedColor : undefined}
    >
      {children}

      <ArkColorPicker.HiddenInput />
    </RootBase>
  );
}

type ColorPickerClearTriggerProps = HTMLArkProps<"button">;

export interface ColorPickerAreaProps extends ArkColorPicker.AreaProps {
  /** Overlay a dot grid on the area. */
  showDots?: boolean;
}

export type ColorPickerInputProps = Partial<ArkColorPicker.ChannelInputProps>;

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
  slot: "channelSliderLabel",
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
  { slot: "channelSliderValueText", name: "ChannelSliderValueText" },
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
function EyeDropperTrigger(props: ArkColorPicker.EyeDropperTriggerProps) {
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
      data-color-picker-clear-trigger=""
      onClick={(event) => {
        api.setValue(parseColor("rgba(0, 0, 0, 0)"));
        onClick?.(event);
      }}
    />
  );
}

/** Transparency grid with the current color on top, sized for input addons. */
function SwatchPreview({ className, ...rest }: ComponentPropsWithRef<"div">) {
  const slots = useSlots();

  return (
    <div
      {...rest}
      className={slots.inputSwatch({ className })}
      data-color-picker-input-swatch=""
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
function DefaultContent() {
  const classNames = useClassNames();
  const slots = useSlots();

  return (
    <>
      <Area>
        <AreaBackground />
        <AreaThumb />
      </Area>

      <View format="hsla">
        <div
          className={slots.channelRow({ className: classNames?.channelRow })}
        >
          <EyeDropperTrigger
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
              <ChannelSlider channel={channel} key={channel}>
                {channel === "alpha" && <TransparencyGrid />}
                <ChannelSliderTrack />
                <ChannelSliderThumb />
              </ChannelSlider>
            ))}
          </div>
        </div>
      </View>
    </>
  );
}

export interface ColorPickerProps extends ComponentProps<typeof Root> {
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

function ColorPickerShorthand({
  children,
  clearable = false,
  variant,
  ...rest
}: ColorPickerProps) {
  return (
    <Root {...rest}>
      <Control>
        <InputGroup variant={variant}>
          <Trigger
            render={
              <InputGroup.Addon>
                <SwatchPreview />
              </InputGroup.Addon>
            }
          />

          <Input render={<InputGroup.Input />} />

          {clearable && <ShorthandClearTrigger />}
        </InputGroup>
      </Control>

      <Portal>
        <Positioner>
          <Content>{children ?? <DefaultContent />}</Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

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

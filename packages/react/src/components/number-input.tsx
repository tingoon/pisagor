import { NumberInput as ArkNumberInput } from "@ark-ui/react/number-input";
import type {
  NumberInputDecrementTriggerProps as NumberInputDecrementTriggerPrimitiveProps,
  NumberInputIncrementTriggerProps as NumberInputIncrementTriggerPrimitiveProps,
  NumberInputInputProps as NumberInputInputPrimitiveProps,
  NumberInputRootProps as NumberInputRootPrimitiveProps,
} from "@ark-ui/react/number-input";
import { MinusIcon, PlusIcon } from "@phosphor-icons/react";
import type {
  NumberInputContract,
  NumberInputRootContract,
} from "@pisagor/contracts";
import { numberInputRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../internal";
import type { ReactNode } from "react";
import { Button } from "./button";
import { Field } from "./field";
import { Input as TextInput, type InputProps } from "./input";
import { useLocale } from "./provider/context";

// #region Context
const { withContext, withProvider, useSlots } = createSlotContext({
  name: "NumberInput",
  recipe: numberInputRecipe,
});
// #endregion

// #region Types
type NumberInputRootBaseProps = NumberInputRootPrimitiveProps &
  NumberInputRootContract;

export type NumberInputRootProps = Omit<
  NumberInputRootBaseProps,
  "onValueChange"
> & {
  /** Called with the numeric value when the input changes. */
  onValueChange?: (value: number) => void;
};

export interface NumberInputProps
  extends Omit<NumberInputRootProps, "children">, NumberInputContract {
  /**
   * Whether to show a clear button when the input has a value.
   *
   * @defaultValue false
   */
  clearable?: boolean;
  /** Scrubbable label rendered above the control. */
  label?: ReactNode;
  /** Placeholder text for the input. */
  placeholder?: string;
  /** Props forwarded to the text input. */
  inputProps?: Omit<InputProps, "placeholder" | "size" | "variant">;
  /**
   * Whether to render the decrement and increment buttons.
   *
   * @defaultValue true
   */
  showTriggers?: boolean;
}

export type NumberInputDecrementTriggerProps =
  NumberInputDecrementTriggerPrimitiveProps;

export type NumberInputIncrementTriggerProps =
  NumberInputIncrementTriggerPrimitiveProps;

export type NumberInputInputProps = NumberInputInputPrimitiveProps;
// #endregion

// #region Anatomy
const RootBase = withProvider(ArkNumberInput.Root, "root");

/** Root; `onValueChange` receives the numeric value. */
function Root({ onValueChange, ...rest }: NumberInputRootProps) {
  return (
    <RootBase
      {...rest}
      onValueChange={
        onValueChange
          ? (details) => onValueChange(details.valueAsNumber)
          : undefined
      }
    />
  );
}

const Label = withContext(ArkNumberInput.Label, "label");

const Scrubber = withContext(ArkNumberInput.Scrubber, "scrubber");

const Control = withContext(ArkNumberInput.Control, "control");

const Input = withContext(ArkNumberInput.Input, "input");

const ValueText = withContext(ArkNumberInput.ValueText, "valueText");

const DecrementTriggerBase = withContext(
  ArkNumberInput.DecrementTrigger,
  "decrementTrigger",
);

/** Decrement trigger with a localized default `aria-label`. */
function DecrementTrigger(props: NumberInputDecrementTriggerProps) {
  const { m } = useLocale();

  return (
    <DecrementTriggerBase aria-label={m("numberInput.decrement")} {...props} />
  );
}

const IncrementTriggerBase = withContext(
  ArkNumberInput.IncrementTrigger,
  "incrementTrigger",
);

/** Increment trigger with a localized default `aria-label`. */
function IncrementTrigger(props: NumberInputIncrementTriggerProps) {
  const { m } = useLocale();

  return (
    <IncrementTriggerBase aria-label={m("numberInput.increment")} {...props} />
  );
}

/** Clears the value; renders nothing while empty. Not an Ark part. */
function ClearTrigger({ className }: { className?: string }) {
  const slots = useSlots();

  return (
    <ArkNumberInput.Context>
      {(api) => {
        const hasValue =
          api.value !== undefined &&
          api.value !== null &&
          String(api.value).length > 0;

        if (!hasValue) {
          return null;
        }

        return (
          <TextInput.ClearButton
            className={slots.clearTrigger({ className })}
            onClear={() => api.clearValue()}
          />
        );
      }}
    </ArkNumberInput.Context>
  );
}
// #endregion

// #region Shorthand
export function NumberInputShorthand({
  classNames,
  clearable = false,
  inputProps,
  label,
  placeholder,
  showTriggers = true,
  ...rest
}: NumberInputProps) {
  return (
    <Root {...rest}>
      {label !== undefined && (
        <Scrubber
          className={classNames?.scrubber}
          render={<Label render={<Field.Label>{label}</Field.Label>} />}
        />
      )}

      <Control
        className={classNames?.control}
        data-clearable={clearable || undefined}
      >
        {showTriggers && (
          <DecrementTrigger
            className={classNames?.decrementTrigger}
            render={
              <Button variant="ghost">
                <MinusIcon aria-hidden />
              </Button>
            }
          />
        )}

        <Input
          className={classNames?.input}
          render={<TextInput {...inputProps} placeholder={placeholder} />}
        />

        {clearable && <ClearTrigger className={classNames?.clearTrigger} />}

        {showTriggers && (
          <IncrementTrigger
            className={classNames?.incrementTrigger}
            render={
              <Button variant="ghost">
                <PlusIcon aria-hidden />
              </Button>
            }
          />
        )}
      </Control>
    </Root>
  );
}
// #endregion

export type {
  NumberInputLabelProps,
  NumberInputScrubberProps,
  NumberInputValueTextProps,
} from "@ark-ui/react/number-input";

export const NumberInput = Object.assign(NumberInputShorthand, {
  ClearTrigger,
  Control,
  DecrementTrigger,
  IncrementTrigger,
  Input,
  Label,
  Root,
  Scrubber,
  ValueText,
});

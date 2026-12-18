import { NumberInput as ArkNumberInput } from "@ark-ui/react/number-input";
import { MinusIcon, PlusIcon } from "@phosphor-icons/react";
import { numberInputRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../utils";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "./button";
import { Field } from "./field";
import { Input as TextInput, type InputProps } from "./input";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider, useSlots } = createSlotContext({
  name: "NumberInput",
  recipe: numberInputRecipe,
});

const RootBase = withProvider(ArkNumberInput.Root, "root");

/** Root; `onValueChange` receives the numeric value. */
function Root({
  onValueChange,
  ...rest
}: Omit<ComponentProps<typeof RootBase>, "onValueChange"> & {
  /** Called with the numeric value when the input changes. */
  onValueChange?: (value: number) => void;
}) {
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

export type NumberInputDecrementTriggerProps =
  ArkNumberInput.DecrementTriggerProps;

export type NumberInputIncrementTriggerProps =
  ArkNumberInput.IncrementTriggerProps;

export type NumberInputInputProps = ArkNumberInput.InputProps;

// #region Shorthand
export interface NumberInputProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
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

function NumberInputShorthand({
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
          render={<Label render={<Field.Label>{label}</Field.Label>} />}
        />
      )}

      <Control data-clearable={clearable || undefined}>
        {showTriggers && (
          <DecrementTrigger
            render={
              <Button variant="ghost">
                <MinusIcon aria-hidden />
              </Button>
            }
          />
        )}

        <Input
          render={<TextInput {...inputProps} placeholder={placeholder} />}
        />

        {clearable && <ClearTrigger />}

        {showTriggers && (
          <IncrementTrigger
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

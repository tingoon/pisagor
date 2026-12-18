import { PinInput as ArkPinInput } from "@ark-ui/react/pin-input";
import type { InputOtpRootContract } from "@pisagor/contracts";
import {
  type FormControlShellVariantProps,
  inputOtpRecipe,
  inputRootRecipe,
} from "@pisagor/recipes";
import { type ComponentProps, Fragment, createContext, use } from "react";
import { createSlotContext } from "../utils";
import { useFormControlSurface } from "./surface/use-form-control-surface";

// #region Anatomy
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "InputOTP",
  recipe: inputOtpRecipe,
});

const OptionsContext = createContext<FormControlShellVariantProps>({});

const RootBase = withProvider(ArkPinInput.Root, "root");

/** Root; renders the hidden form input and shares `size` / `variant`. */
function Root({
  children,
  count = 6,
  otp = true,
  placeholder,
  onValueChange,
  size,
  variant,
  ...rest
}: Omit<ComponentProps<typeof RootBase>, "count" | "onValueChange"> &
  InputOtpRootContract & {
    /**
     * Number of pin slots (Ark `count`). Shorthand also accepts `length`.
     *
     * @defaultValue 6
     */
    count?: number;
    /** Called with the slot values when they change. */
    onValueChange?: (value: string[]) => void;
  }) {
  return (
    <OptionsContext value={{ size, variant }}>
      <RootBase
        {...rest}
        count={count}
        onValueChange={
          onValueChange ? (details) => onValueChange(details.value) : undefined
        }
        otp={otp}
        placeholder={placeholder ?? ""}
        size={size}
      >
        {children}

        <ArkPinInput.HiddenInput />
      </RootBase>
    </OptionsContext>
  );
}

const Label = withContext(ArkPinInput.Label, "label");

const Control = withContext(ArkPinInput.Control, "control");

/** One character slot, styled like a form input. */
function Input({ size, variant, className, ...rest }: InputOTPInputProps) {
  const slots = useSlots();
  const options = use(OptionsContext);
  const surfaceVariant = useFormControlSurface();
  const resolvedSize = size ?? options.size ?? "md";
  const resolvedVariant = variant ?? options.variant ?? "primary";

  // Plain input (not Field.Input) so each slot keeps its own pin-input id.
  return (
    <ArkPinInput.Input
      {...rest}
      className={inputRootRecipe({
        className: slots.input({ className }),
        size: resolvedSize,
        surfaceVariant,
        variant: resolvedVariant,
      })}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
    />
  );
}

const Separator = withContext("hr", "separator");
// #endregion

export type InputOTPInputProps = ArkPinInput.InputProps &
  Pick<InputOtpRootContract, "size" | "variant">;

// #region Shorthand
export interface InputOTPProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  /**
   * Number of input slots.
   *
   * @defaultValue 6
   */
  length?: number;
  /** Insert a separator after every `groupSize` slots. */
  groupSize?: number;
}

function InputOTPShorthand({ groupSize, length = 6, ...rest }: InputOTPProps) {
  return (
    <Root {...rest} count={rest.count ?? length}>
      <Control>
        {Array.from({ length }, (_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: slots are positional.
          <Fragment key={index}>
            {groupSize !== undefined &&
              index > 0 &&
              index % groupSize === 0 && <Separator />}
            <Input index={index} />
          </Fragment>
        ))}
      </Control>
    </Root>
  );
}
// #endregion

export const InputOTP = Object.assign(InputOTPShorthand, {
  Control,
  Input,
  Label,
  Root,
  Separator,
});

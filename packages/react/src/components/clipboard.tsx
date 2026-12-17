import { Clipboard as ArkClipboard } from "@ark-ui/react/clipboard";
import type { ClipboardRootProps as ClipboardRootPrimitiveProps } from "@ark-ui/react/clipboard";
import { CheckIcon, ClipboardIcon } from "@phosphor-icons/react";
import type {
  ClipboardContract,
  ClipboardRootContract,
} from "@pisagor/contracts";
import { clipboardRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../internal";
import { Button, type ButtonProps } from "./button";
import { useLocale } from "./provider/context";
import { useFormControlSurface } from "./surface/use-form-control-surface";

// #region Context
const { Context, withContext } = createSlotContext({
  name: "Clipboard",
  recipe: clipboardRecipe,
});
// #endregion

// #region Types
type ClipboardRootProps = ClipboardRootPrimitiveProps & ClipboardRootContract;

export interface ClipboardProps
  extends
    Omit<ClipboardRootProps, "children" | "variant">,
    Omit<ClipboardRootContract, "variant">,
    ClipboardContract {
  copiedIcon?: ReactNode;
  copyIcon?: ReactNode;
  label?: ReactNode;
  /** Extra props forwarded to the label element */
  labelProps?: Omit<
    ComponentProps<typeof ArkClipboard.Label>,
    "children" | "className"
  >;
}
// #endregion

// #region Anatomy
function Root({
  size = "md",
  valueSize,
  variant,
  surfaceVariant,
  recipe = clipboardRecipe,
  className,
  children,
  ...rest
}: ClipboardRootProps) {
  const surfaceFromContext = useFormControlSurface();
  const resolved = {
    size,
    surfaceVariant: surfaceVariant ?? surfaceFromContext,
    valueSize: valueSize ?? size,
    variant,
  };
  const slots = recipe(resolved);

  return (
    <Context value={{ slots, variants: resolved as never }}>
      <ArkClipboard.Root {...rest} className={className}>
        {children}
      </ArkClipboard.Root>
    </Context>
  );
}

const Control = withContext(ArkClipboard.Control, "control");

const Input = withContext(ArkClipboard.Input, "input");

const ValueText = withContext(ArkClipboard.ValueText, "valueText");

const Indicator = withContext(ArkClipboard.Indicator, "indicator");

const Field = withContext("div", "field");

const Label = withContext(ArkClipboard.Label, "label");
// #endregion

// #region Closed
function ClipboardShorthand({
  size = "md",
  buttonSize = `icon-${size ?? "md"}` as ButtonProps["size"],
  buttonVariant,
  controlVariant,
  valueSize = size ?? "md",
  variant: displayVariant = "input",
  buttonAriaLabel: buttonAriaLabelProp,
  copiedIcon = <CheckIcon />,
  copyIcon = <ClipboardIcon />,
  label,
  labelProps,
  recipe,
  className,
  classNames,
  ...rest
}: ClipboardProps) {
  const { m } = useLocale();
  const buttonAriaLabel = m("clipboard.copy", buttonAriaLabelProp);

  const control = (
    <Control className={classNames?.control}>
      {displayVariant === "input" && (
        <Input className={classNames?.input} readOnly />
      )}

      {displayVariant === "value" && (
        <ValueText className={classNames?.valueText} />
      )}

      <ArkClipboard.Trigger
        render={
          <Button
            aria-label={buttonAriaLabel}
            size={buttonSize}
            type="button"
            variant={buttonVariant}
          >
            <Indicator className={classNames?.indicator} copied={copiedIcon}>
              {copyIcon}
            </Indicator>
          </Button>
        }
      />
    </Control>
  );

  return (
    <Root
      {...rest}
      className={className}
      recipe={recipe}
      size={size}
      valueSize={valueSize}
      variant={controlVariant}
    >
      {label ? (
        <Field className={classNames?.field}>
          <Label {...labelProps} className={classNames?.label}>
            {label}
          </Label>
          {control}
        </Field>
      ) : (
        control
      )}
    </Root>
  );
}
// #endregion

export const Clipboard = Object.assign(ClipboardShorthand, {
  Control,
  Field,
  Indicator,
  Input,
  Label,
  Root,
  ValueText,
});

import { Editable as ArkEditable } from "@ark-ui/react/editable";
import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { buttonRecipe, editableRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { ComponentProps } from "react";
import { type FormControlVariant } from "../internal";
import { createSlotContext } from "../utils";
import { Button, type ButtonProps } from "./button";
import { Input as TextInput, type InputProps } from "./input";
import { useLocale } from "./provider/context";
import { Textarea } from "./textarea";
import { useFormControlSurface } from "./surface/use-form-control-surface";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Editable",
  recipe: editableRecipe,
});

const RootBase = withProvider(ArkEditable.Root, "root");

function Root({
  orientation = "horizontal",
  defaultValue,
  value,
  onValueChange,
  ...rest
}: Omit<
  ComponentProps<typeof RootBase>,
  "onValueChange" | "value" | "defaultValue"
> & {
  /** The orientation of the editable */
  orientation?: "horizontal" | "vertical";
  /**
   * Initial text value when uncontrolled.
   *
   * @remarks
   *   Ignored when `value` is set.
   */
  defaultValue?: string;
  /**
   * Controlled text value.
   *
   * @remarks
   *   When set, `defaultValue` is ignored. Pair with `onValueChange` to handle
   *   updates.
   */
  value?: string;
  /**
   * Called when the text value changes.
   *
   * @remarks
   *   Receives the string value directly, not Ark UI event details.
   */
  onValueChange?: (value: string) => void;
}) {
  return (
    <RootBase
      {...rest}
      data-orientation={orientation}
      defaultValue={defaultValue}
      onValueChange={
        onValueChange
          ? (
              details: Parameters<
                NonNullable<ArkEditable.RootProps["onValueChange"]>
              >[0],
            ) => onValueChange(details.value)
          : undefined
      }
      value={value}
    />
  );
}

const Area = withContext(ArkEditable.Area, "area");

const Input = withContext(ArkEditable.Input, "input");

function Preview({
  controlVariant = "primary",
  size = "md",
  variant = "outline",
  buttonRecipe: buttonRecipeProp = buttonRecipe,
  className,
  ...rest
}: EditablePreviewProps) {
  const surfaceVariant = useFormControlSurface();
  const slots = editableRecipe({
    surfaceVariant,
    variant: controlVariant,
  });

  return (
    <ArkEditable.Preview
      {...rest}
      className={cn(
        buttonRecipeProp({ clickEffect: false, size, variant }).base(),
        slots.preview(),
        className,
      )}
      data-variant={controlVariant}
    />
  );
}

const Control = withContext(ArkEditable.Control, "control");

const EditTrigger = withContext(ArkEditable.EditTrigger, "editTrigger");

const CancelTrigger = withContext(ArkEditable.CancelTrigger, "cancelTrigger");

const SubmitTrigger = withContext(ArkEditable.SubmitTrigger, "submitTrigger");
// #endregion

export type EditableInputProps = Omit<ArkEditable.InputProps, "size">;

export interface EditablePreviewProps extends ArkEditable.PreviewProps {
  /** Form shell variant. Defaults to `primary`. */
  controlVariant?: FormControlVariant;
  /**
   * The size of the preview
   *
   * @defaultValue "md"
   */
  size?: ButtonProps["size"];
  /**
   * The variant of the preview
   *
   * @defaultValue "outline"
   */
  variant?: ButtonProps["variant"];
  /**
   * Button style recipe. Defaults to `buttonRecipe` from
   * `@pisagor/recipes/button`.
   *
   * @defaultValue buttonRecipe
   */
  buttonRecipe?: typeof buttonRecipe;
}

// #region Shorthand
const iconSize = { lg: "icon-lg", md: "icon-md", sm: "icon-sm" } as const;

export interface EditableShorthandProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  /** Render a `Textarea` instead of a single-line `Input`. */
  multiline?: boolean;
  /**
   * Whether to render cancel and submit buttons.
   *
   * @defaultValue true
   */
  showControls?: boolean;
  /** Input and preview size. */
  size?: InputProps["size"];
}

function EditableShorthand({
  multiline = false,
  placeholder,
  showControls = true,
  size = "md",
  ...rest
}: EditableShorthandProps) {
  const { m } = useLocale();
  const buttonSize = iconSize[size ?? "md"] ?? "icon-md";

  return (
    <Root {...rest} placeholder={placeholder}>
      <Area>
        <Input render={multiline ? <Textarea /> : <TextInput size={size} />} />
        <Preview size={size} />
      </Area>

      {showControls && (
        <Control>
          <CancelTrigger
            render={
              <Button
                aria-label={m("editable.cancel")}
                size={buttonSize}
                variant="outline"
              >
                <XIcon />
              </Button>
            }
          />
          <SubmitTrigger
            render={
              <Button
                aria-label={m("editable.submit")}
                size={buttonSize}
                variant="outline"
              >
                <CheckIcon />
              </Button>
            }
          />
        </Control>
      )}
    </Root>
  );
}
// #endregion

export const Editable = Object.assign(EditableShorthand, {
  Area,
  CancelTrigger,
  Control,
  EditTrigger,
  Input,
  Preview,
  Root,
  SubmitTrigger,
});

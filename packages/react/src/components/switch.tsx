import { Switch as ArkSwitch } from "@ark-ui/react/switch";
import { switchRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Switch",
  recipe: switchRecipe,
});

const Root = withProvider(ArkSwitch.Root, "root");

const Control = withContext(ArkSwitch.Control, "control");

const Thumb = withContext(ArkSwitch.Thumb, "thumb");

function HiddenInput(props: ArkSwitch.HiddenInputProps) {
  return <ArkSwitch.HiddenInput {...props} />;
}
// #endregion

// #region Closed
export interface SwitchProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  /** Extra props forwarded to the switch control element */
  controlProps?: Omit<ArkSwitch.ControlProps, "children" | "className">;
  /** Extra props forwarded to the hidden input element (e.g. tabIndex) */
  hiddenInputProps?: Omit<ArkSwitch.HiddenInputProps, "className">;
  /** Extra props forwarded to the switch thumb element */
  thumbProps?: Omit<ArkSwitch.ThumbProps, "children" | "className">;
}

function SwitchShorthand({
  controlProps,
  hiddenInputProps,
  thumbProps,
  className,
  ...rest
}: SwitchProps) {
  return (
    <Root {...rest} className={className}>
      <Control {...controlProps}>
        <Thumb {...thumbProps} />
      </Control>

      <HiddenInput {...hiddenInputProps} />
    </Root>
  );
}
// #endregion

export const Switch = Object.assign(SwitchShorthand, {
  Control,
  HiddenInput,
  Root,
  Thumb,
});

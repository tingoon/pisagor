import { SignaturePad as ArkSignaturePad } from "@ark-ui/react/signature-pad";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
import { signaturePadRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "SignaturePad",
  recipe: signaturePadRecipe,
});

const Root = withProvider(ArkSignaturePad.Root, "root");

const Control = withContext(ArkSignaturePad.Control, "control");

const Segment = withContext(ArkSignaturePad.Segment, "segment");

const ClearTrigger = withContext(ArkSignaturePad.ClearTrigger, "clearTrigger");

const Guide = withContext(ArkSignaturePad.Guide, "guide");
// #endregion

// #region Closed
export interface SignaturePadProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  /**
   * Whether to show the clear button.
   *
   * @defaultValue true
   */
  clearable?: boolean;
  /** Marks the control as invalid for styling and assistive tech. */
  invalid?: boolean;
}

function SignaturePadShorthand({
  clearable = true,
  invalid = false,
  className,
  ...rest
}: SignaturePadProps) {
  const { m } = useLocale();

  return (
    <Root
      {...rest}
      aria-invalid={invalid || undefined}
      className={className}
      data-invalid={invalid || undefined}
    >
      <Control data-invalid={invalid || undefined}>
        <Segment />
        {clearable ? (
          <ClearTrigger
            render={
              <Button
                aria-label={m("signaturePad.clearSignature")}
                size="icon-md"
                variant="ghost"
              >
                <ArrowCounterClockwiseIcon />
              </Button>
            }
          />
        ) : null}
        <Guide />
      </Control>
    </Root>
  );
}
// #endregion

export const SignaturePad = Object.assign(SignaturePadShorthand, {
  ClearTrigger,
  Control,
  Guide,
  Root,
  Segment,
});

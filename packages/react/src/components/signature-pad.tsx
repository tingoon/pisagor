import { SignaturePad as ArkSignaturePad } from "@ark-ui/react/signature-pad";
import type { SignaturePadRootProps as SignaturePadRootPrimitiveProps } from "@ark-ui/react/signature-pad";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
import type {
  SignaturePadContract,
  SignaturePadRootContract,
} from "@pisagor/contracts";
import { signaturePadRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "SignaturePad",
  recipe: signaturePadRecipe,
});
// #endregion

// #region Types
type SignaturePadRootProps = SignaturePadRootPrimitiveProps &
  SignaturePadRootContract;

export interface SignaturePadProps
  extends Omit<SignaturePadRootProps, "children">, SignaturePadContract {
  /**
   * Whether to show the clear button.
   *
   * @defaultValue true
   */
  clearable?: boolean;
  /** Marks the control as invalid for styling and assistive tech. */
  invalid?: boolean;
}
// #endregion

// #region Anatomy
const Root = withProvider(ArkSignaturePad.Root, "root");

const Control = withContext(ArkSignaturePad.Control, "control");

const Segment = withContext(ArkSignaturePad.Segment, "segment");

const ClearTrigger = withContext(ArkSignaturePad.ClearTrigger, "clearTrigger");

const Guide = withContext(ArkSignaturePad.Guide, "guide");
// #endregion

// #region Closed
function SignaturePadShorthand({
  clearable = true,
  invalid = false,
  className,
  classNames,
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
      <Control
        className={classNames?.control}
        data-invalid={invalid || undefined}
      >
        <Segment className={classNames?.segment} />
        {clearable ? (
          <ClearTrigger
            className={classNames?.clearTrigger}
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
        <Guide className={classNames?.guide} />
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

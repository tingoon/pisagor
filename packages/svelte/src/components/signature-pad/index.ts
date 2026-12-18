import SignaturePadShorthand from "./signature-pad.svelte";
import ClearTrigger from "./signature-pad-clear-trigger.svelte";
import Control from "./signature-pad-control.svelte";
import Guide from "./signature-pad-guide.svelte";
import Root from "./signature-pad-root.svelte";
import Segment from "./signature-pad-segment.svelte";

export const SignaturePad = Object.assign(SignaturePadShorthand, {
  ClearTrigger,
  Control,
  Guide,
  Root,
  Segment,
});

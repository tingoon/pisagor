import Pad from "./signature-pad.svelte";
import PadClearTrigger from "./signature-pad-clear-trigger.svelte";
import PadControl from "./signature-pad-control.svelte";
import PadGuide from "./signature-pad-guide.svelte";
import PadRoot from "./signature-pad-root.svelte";
import PadSegment from "./signature-pad-segment.svelte";
export const SignaturePad = Object.assign(SignaturePadShorthand, {
  ClearTrigger: PadClearTrigger,
  Control: PadControl,
  Guide: PadGuide,
  Root: PadRoot,
  Segment: PadSegment,
});

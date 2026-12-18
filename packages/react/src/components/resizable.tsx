import { Splitter as ArkSplitter } from "@ark-ui/react/splitter";
import { DotsSixVerticalIcon } from "@phosphor-icons/react";
import type { ResizableEdgeHandleRootContract } from "@pisagor/contracts";
import { resizableEdgeHandleRecipe, resizableRecipe } from "@pisagor/recipes";
import {
  type ComponentProps,
  type ComponentPropsWithRef,
  useCallback,
  useRef,
} from "react";
import { createSlotContext } from "../utils";
import { useLocale } from "./provider/context";

export {
  createSplitterRegistry as createRegistry,
  useSplitter,
  useSplitterContext,
} from "@ark-ui/react/splitter";

export type HandlePosition = "bottom" | "center" | "top";
export type EdgePlacement = "end" | "start";

export interface ResizableEdgeHandleProps
  extends ComponentProps<"button">, ResizableEdgeHandleRootContract {
  /** Which edge of the resizable region the handle sits on. */
  placement: EdgePlacement;
  /** Vertical placement of the visible grip. @defaultValue `"center"` */
  handlePosition?: HandlePosition;
  /** Minimum width in pixels. @defaultValue 1 */
  minWidth?: number;
  /** Maximum width in pixels, used by the End key and `aria-valuemax`. */
  maxWidth?: number;
  /** Width change in pixels per arrow key press. @defaultValue 10 */
  step?: number;
  /** Current width in pixels. */
  width: number;
  /** Accessible label for the resize control. */
  label: string;
  /** Called during drag for live width updates. */
  onResizeChange?: (width: number) => void;
  /** Called when a resize interaction ends. */
  onResizeEnd?: () => void;
  /** Called when a resize interaction starts. */
  onResizeStart?: () => void;
  /** Called when the width settles after drag or double-click reset. */
  onWidthChange: (width: number) => void;

  /**
   * Style recipe override.
   *
   * @defaultValue resizableRecipe
   */
  recipe?: typeof resizableRecipe;
}

export type ResizableResizeTriggerProps = ArkSplitter.ResizeTriggerProps & {
  recipe?: typeof resizableEdgeHandleRecipe;
};

export type ResizablePanelProps = ArkSplitter.PanelProps;

export type ResizableResizeTriggerIndicatorProps =
  ArkSplitter.ResizeTriggerIndicatorProps;

export type ResizableContextProps = ArkSplitter.ContextProps;

export type ResizableRootProviderProps = ArkSplitter.RootProviderProps;

// #region Anatomy
const {
  Context: ResizableStylesContext,
  withContext,
  withProvider,
} = createSlotContext({
  name: "Resizable",
  recipe: resizableRecipe,
});

function EdgeHandle({
  placement,
  handlePosition = "center",
  label,
  minWidth = 1,
  maxWidth,
  step = 10,
  width,
  onKeyDown,
  onResizeChange,
  onResizeEnd,
  onResizeStart,
  onWidthChange,
  recipe = resizableEdgeHandleRecipe,
  className,
  ...rest
}: ResizableEdgeHandleProps) {
  const initialWidthRef = useRef(width);
  const startXRef = useRef(0);
  const startWidthRef = useRef(width);
  const liveWidthRef = useRef(width);
  const isStart = placement === "start";
  const edgeHandle = recipe({ handlePosition, placement });

  const applyWidth = useCallback(
    (nextWidth: number) => {
      liveWidthRef.current = nextWidth;
      startWidthRef.current = nextWidth;
      onResizeChange?.(nextWidth);
      onWidthChange(nextWidth);
    },
    [onResizeChange, onWidthChange],
  );

  const clamp = (value: number) =>
    Math.min(maxWidth ?? Number.POSITIVE_INFINITY, Math.max(minWidth, value));

  return (
    // biome-ignore lint/a11y/useSemanticElements: focusable window-splitter handle; <hr> cannot take focus or children
    <button
      {...rest}
      aria-label={label}
      aria-orientation="vertical"
      aria-valuemax={maxWidth}
      aria-valuemin={minWidth}
      aria-valuenow={Math.round(width)}
      className={edgeHandle.base({ className })}
      data-handle-position={handlePosition}
      data-resizable-edge-handle=""
      onDoubleClick={(event) => {
        event.preventDefault();
        onResizeEnd?.();
        applyWidth(initialWidthRef.current);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        const grow = isStart ? "ArrowRight" : "ArrowLeft";
        const shrink = isStart ? "ArrowLeft" : "ArrowRight";
        const next =
          event.key === grow
            ? width + step
            : event.key === shrink
              ? width - step
              : event.key === "Home"
                ? minWidth
                : event.key === "End" && maxWidth !== undefined
                  ? maxWidth
                  : event.key === "Enter"
                    ? initialWidthRef.current
                    : undefined;
        if (next === undefined) {
          return;
        }
        event.preventDefault();
        applyWidth(clamp(next));
      }}
      onLostPointerCapture={() => {
        onResizeEnd?.();
        onWidthChange(liveWidthRef.current);
      }}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        startXRef.current = event.clientX;
        startWidthRef.current = width;
        liveWidthRef.current = width;
        onResizeStart?.();
      }}
      onPointerMove={(event) => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
          return;
        }

        const delta = event.clientX - startXRef.current;
        const next = clamp(
          isStart
            ? startWidthRef.current + delta
            : startWidthRef.current - delta,
        );

        liveWidthRef.current = next;
        onResizeChange?.(next);
      }}
      onPointerUp={(event) => {
        event.currentTarget.releasePointerCapture(event.pointerId);
        onResizeEnd?.();
        onWidthChange(liveWidthRef.current);
      }}
      role="separator"
      type="button"
    >
      <span className={edgeHandle.grip()}>
        <DotsSixVerticalIcon className={edgeHandle.icon()} />
      </span>
    </button>
  );
}

const Root = withProvider(ArkSplitter.Root, "root");

function Panel(props: ResizablePanelProps) {
  return <ArkSplitter.Panel {...props} />;
}

const ResizeTriggerIndicator = withContext(
  ArkSplitter.ResizeTriggerIndicator,
  "resizeTriggerIndicator",
);

const ResizeTriggerBase = withContext(
  ArkSplitter.ResizeTrigger,
  "resizeTrigger",
);

/**
 * Resize trigger with a localized default `aria-label`; compose the indicator /
 * handle yourself.
 */
function ResizeTrigger(props: ResizableResizeTriggerProps) {
  const { m } = useLocale();

  return <ResizeTriggerBase aria-label={m("resizable.resize")} {...props} />;
}

/** Visible grip inside a resize trigger; pass your own icon. */
const ResizeTriggerHandle = withContext("div", "resizeTriggerHandle");

function ResizableContext(props: ResizableContextProps) {
  return <ArkSplitter.Context {...props} />;
}

function ResizableRootProvider({
  children,
  recipe = resizableRecipe,
  className,
  ...rest
}: ResizableRootProviderProps) {
  const slots = recipe();

  return (
    <ResizableStylesContext value={{ slots, variants: {} as never }}>
      <ArkSplitter.RootProvider {...rest} className={slots.root({ className })}>
        {children}
      </ArkSplitter.RootProvider>
    </ResizableStylesContext>
  );
}
// #endregion

// #region Display Names
EdgeHandle.displayName = "Resizable.EdgeHandle";
Panel.displayName = "Resizable.Panel";
ResizeTrigger.displayName = "Resizable.ResizeTrigger";
ResizableContext.displayName = "Resizable.Context";
ResizableRootProvider.displayName = "Resizable.RootProvider";
// #endregion

export const Resizable = Object.assign(Root, {
  Context: ResizableContext,
  EdgeHandle,
  Panel,
  ResizeTrigger,
  ResizeTriggerHandle,
  ResizeTriggerIndicator,
  RootProvider: ResizableRootProvider,
});

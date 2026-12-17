import type { FrameRootContract } from "@pisagor/contracts";
import { frameRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../internal";
import { SurfaceContext } from "./surface/surface.context";

// #region Context
const {
  Context: FrameStylesContext,
  useSlots,
  withContext,
} = createSlotContext({
  name: "Frame",
  recipe: frameRecipe,
});
// #endregion

// #region Anatomy
export function FrameRoot({
  size = "md",
  children,
  recipe = frameRecipe,
  className,
  ...rest
}: ComponentProps<"div"> & FrameRootContract) {
  const slots = recipe({ size });

  return (
    <SurfaceContext value={{ depth: 0, variant: "secondary" }}>
      <FrameStylesContext value={{ slots, variants: {} as never }}>
        <div
          {...rest}
          className={slots.root({ className })}
          data-part="root"
          data-scope="frame"
        >
          {children}
        </div>
      </FrameStylesContext>
    </SurfaceContext>
  );
}

export function FramePanel({
  children,
  className,
  ...rest
}: ComponentProps<"div">) {
  const slots = useSlots();

  return (
    <div
      {...rest}
      className={slots.panel({ className })}
      data-part="panel"
      data-scope="frame"
    >
      <SurfaceContext value={{ depth: 1, variant: "default" }}>
        {children}
      </SurfaceContext>
    </div>
  );
}

export const FrameHeader = withContext("header", {
  slot: "panelHeader",
  name: "Header",
  part: "panel-header",
});

export const FrameTitle = withContext("div", {
  slot: "panelTitle",
  name: "Title",
  part: "panel-title",
});

export const FrameDescription = withContext("div", {
  slot: "panelDescription",
  name: "Description",
  part: "panel-description",
});

export const FrameFooter = withContext("footer", {
  slot: "panelFooter",
  name: "Footer",
  part: "panel-footer",
});
// #endregion

// #region Types
export type FrameRootProps = ComponentProps<typeof FrameRoot>;
export type FramePanelProps = ComponentProps<typeof FramePanel>;
export type FrameHeaderProps = ComponentProps<typeof FrameHeader>;
export type FrameTitleProps = ComponentProps<typeof FrameTitle>;
export type FrameDescriptionProps = ComponentProps<typeof FrameDescription>;
export type FrameFooterProps = ComponentProps<typeof FrameFooter>;
// #endregion

FrameRoot.displayName = "Frame";
FramePanel.displayName = "Frame.Panel";

export const Frame = Object.assign(FrameRoot, {
  Description: FrameDescription,
  Footer: FrameFooter,
  Header: FrameHeader,
  Panel: FramePanel,
  Title: FrameTitle,
});

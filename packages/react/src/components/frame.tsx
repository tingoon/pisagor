import type { FrameRootContract } from "@pisagor/contracts";
import { frameRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";
import { SurfaceContext } from "./surface/surface.context";

// #region Anatomy
const {
  Context: FrameStylesContext,
  useSlots,
  withContext,
} = createSlotContext({
  name: "Frame",
  recipe: frameRecipe,
});

function Root({
  size = "md",
  children,
  recipe = frameRecipe,
  className,
  ...rest
}: ComponentProps<"div"> &
  FrameRootContract & {
    recipe?: typeof frameRecipe;
  }) {
  const slots = recipe({ size });

  return (
    <SurfaceContext value={{ depth: 0, variant: "secondary" }}>
      <FrameStylesContext value={{ slots, variants: {} as never }}>
        <div {...rest} className={slots.root({ className })} data-frame-root="">
          {children}
        </div>
      </FrameStylesContext>
    </SurfaceContext>
  );
}

function Panel({ children, className, ...rest }: ComponentProps<"div">) {
  const slots = useSlots();

  return (
    <div {...rest} className={slots.panel({ className })} data-frame-panel="">
      <SurfaceContext value={{ depth: 1, variant: "default" }}>
        {children}
      </SurfaceContext>
    </div>
  );
}

const Header = withContext("header", {
  slot: "header",
  name: "Header",
  part: "panel-header",
});

const Title = withContext("div", {
  slot: "title",
  name: "Title",
  part: "panel-title",
});

const Description = withContext("div", {
  slot: "description",
  name: "Description",
  part: "panel-description",
});

const Footer = withContext("footer", {
  slot: "footer",
  name: "Footer",
  part: "panel-footer",
});
// #endregion

Root.displayName = "Frame";
Panel.displayName = "Frame.Panel";

export const Frame = Object.assign(Root, {
  Description,
  Footer,
  Header,
  Panel,
  Title,
});

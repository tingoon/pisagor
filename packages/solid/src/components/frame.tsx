import type { FrameRootContract } from "@pisagor/contracts";
import { frameRecipe } from "@pisagor/recipes";
import type { ComponentProps, JSX } from "solid-js";
import { createMemo, splitProps } from "solid-js";
import { createSlotContext } from "../internal";
import { SurfaceContext } from "./surface/surface.context";

// #region Anatomy
const {
  Context: FrameStylesContext,
  useStyles,
  withContext,
} = createSlotContext({
  name: "Frame",
  recipe: frameRecipe,
});
// #endregion

// #region Types
export type FrameRootProps = ComponentProps<"div"> & FrameRootContract;
export type FramePanelProps = ComponentProps<"div"> & {
  recipe?: typeof frameRecipe;
};
function Root(props: FrameRootProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "children",
    "recipe",
    "size",
    "class",
  ]);
  const slots = createMemo(() =>
    (local.recipe ?? frameRecipe)({ size: local.size ?? "md" }),
  );

  return (
    <SurfaceContext value={{ depth: 0, variant: "secondary" }}>
      <FrameStylesContext
        value={{
          get slots() {
            return slots();
          },
          variants: {},
        }}
      >
        <div
          {...rest}
          class={slots().base({ class: local.class })}
          data-frame-root=""
        >
          {local.children}
        </div>
      </FrameStylesContext>
    </SurfaceContext>
  );
}

function Panel(props: FramePanelProps): JSX.Element {
  const [local, rest] = splitProps(props, ["children", "class"]);
  const styles = useStyles();

  return (
    <div
      {...rest}
      class={styles.slots.panel({ class: local.class })}
      data-frame-panel=""
    >
      <SurfaceContext value={{ depth: 1, variant: "default" }}>
        {local.children}
      </SurfaceContext>
    </div>
  );
}

const Header = withContext<ComponentProps<"header">>("header", {
  name: "Header",
  part: "panel-header",
  slot: "header",
});

const Title = withContext<ComponentProps<"div">>("div", {
  name: "Title",
  part: "panel-title",
  slot: "title",
});

const Description = withContext<ComponentProps<"div">>("div", {
  name: "Description",
  part: "panel-description",
  slot: "description",
});

const Footer = withContext<ComponentProps<"footer">>("footer", {
  name: "Footer",
  part: "panel-footer",
  slot: "footer",
});
// #endregion

export const Frame = Object.assign(Root, {
  Description,
  Footer,
  Header,
  Panel,
  Title,
});

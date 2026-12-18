import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import { linkBoxRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "LinkBox",
  recipe: linkBoxRecipe,
});

/** Morphable root (`render` → article/section). */
const Root = withProvider(ark.div, {
  slot: "root",
  defaultProps: { "data-link-box-root": "" },
});

/** Overlay link for router `Link` / `render`. */
const LinkOverlayLink = withContext(ark.a, {
  slot: "overlay",
  defaultProps: { "data-link-box-overlay": "" },
});
// #endregion

export const LinkBox = Object.assign(Root, {
  Overlay: LinkOverlayLink,
});

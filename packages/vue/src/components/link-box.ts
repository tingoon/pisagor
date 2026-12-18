import { ark } from "@ark-ui/vue";
import { linkBoxRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "LinkBox",
  recipe: linkBoxRecipe,
});
const Root = withProvider(ark.div, {
  name: "Root",
});

export const LinkOverlayLink = withContext(ark.a, { name: "Overlay" });
// #endregion

// #region Types
export type LinkBoxRootProps = { class?: unknown };
export type LinkOverlayLinkProps = { class?: unknown };
// #endregion

export const LinkBox = Object.assign(Root, {
  Overlay: LinkOverlayLink,
});

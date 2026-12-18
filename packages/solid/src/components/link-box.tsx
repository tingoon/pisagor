import { ark, type HTMLArkProps } from "@ark-ui/solid";
import { linkBoxRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps } from "solid-js";
import { createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "LinkBox",
  recipe: linkBoxRecipe,
});
// #endregion

// #region Types
export type LinkBoxRootProps = HTMLArkProps<"div">;

export type LinkOverlayLinkProps = HTMLArkProps<"a">;
export const Root: Component<LinkBoxRootProps> = withProvider<
  ComponentProps<typeof ark.div>
>(ark.div, { name: "Root" });

export const LinkOverlayLink = withContext<ComponentProps<typeof ark.a>>(
  ark.a,
  { name: "Overlay" },
);
// #endregion

export const LinkBox = Object.assign(Root, {
  Overlay: LinkOverlayLink,
});

import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import type { LinkBoxRootContract } from "@pisagor/contracts";
import { linkBoxRecipe } from "@pisagor/recipes";
import type { ComponentProps, FunctionComponent } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "LinkBox",
  recipe: linkBoxRecipe,
});
// #endregion

// #region Anatomy
export const LinkBoxRoot = withProvider(ark.div, "root") as FunctionComponent<
  HTMLArkProps<"div"> & LinkBoxRootContract
>;

export const LinkOverlayLink = withContext(ark.a, "overlay");
// #endregion

// #region Types
export type LinkBoxRootProps = ComponentProps<typeof LinkBoxRoot>;
export type LinkOverlayLinkProps = ComponentProps<typeof LinkOverlayLink>;
// #endregion

export const LinkBox = Object.assign(LinkBoxRoot, {
  Overlay: LinkOverlayLink,
});

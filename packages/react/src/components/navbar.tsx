import { navbarRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Navbar",
  recipe: navbarRecipe,
});

const Root = withProvider("header", "root");

const Brand = withContext("div", "brand");

const Content = withContext("div", "content");

const NavBase = withContext("nav", "nav");

function Nav({ "aria-label": ariaLabelProp, ...rest }: ComponentProps<"nav">) {
  const { m } = useLocale();
  const ariaLabel = m("navbar.label", ariaLabelProp);

  return <NavBase {...rest} aria-label={ariaLabel} />;
}

const Actions = withContext("div", "actions");
// #endregion

// #region Display Names
Nav.displayName = "Navbar.Nav";
// #endregion

export const Navbar = Object.assign(Root, {
  Actions,
  Brand,
  Content,
  Nav,
  Root,
});

import type { NavbarContract } from "@pisagor/contracts";
import { navbarRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../internal";
import { useLocale } from "./provider/context";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Navbar",
  recipe: navbarRecipe,
});
// #endregion

// #region Anatomy
export const NavbarRoot = withProvider("header", "root");

export const NavbarBrand = withContext("div", "brand");

export const NavbarContent = withContext("div", "content");

const NavbarNavBase = withContext("nav", "nav");

export function NavbarNav({
  "aria-label": ariaLabelProp,
  ...rest
}: ComponentProps<"nav">) {
  const { m } = useLocale();
  const ariaLabel = m("navbar.label", ariaLabelProp);

  return <NavbarNavBase {...rest} aria-label={ariaLabel} />;
}

export const NavbarActions = withContext("div", "actions");
// #endregion

// #region Types
export type NavbarRootProps = ComponentProps<typeof NavbarRoot>;
export type NavbarPartProps = ComponentProps<typeof NavbarBrand>;
export type NavbarNavProps = ComponentProps<"nav">;

export type NavbarProps = NavbarRootProps & NavbarContract;
// #endregion

// #region Display Names
NavbarNav.displayName = "Navbar.Nav";
// #endregion

export const Navbar = Object.assign(NavbarRoot, {
  Actions: NavbarActions,
  Brand: NavbarBrand,
  Content: NavbarContent,
  Nav: NavbarNav,
  Root: NavbarRoot,
});

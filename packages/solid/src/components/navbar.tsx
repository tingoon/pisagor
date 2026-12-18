import { navbarRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { splitProps } from "solid-js";
import { createSlotContext } from "../internal";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Navbar",
  recipe: navbarRecipe,
});
// #endregion

export type NavbarRootProps = ComponentProps<"header">;

export type NavbarProps = NavbarRootProps;

export type NavbarPartProps = ComponentProps<"div">;
export type NavbarNavProps = ComponentProps<"nav">;

export const Root: Component<NavbarRootProps> = withProvider<
  ComponentProps<"header">
>("header", { name: "Root" });

export const Brand: Component<NavbarPartProps> = withContext<
  ComponentProps<"div">
>("div", {
  name: "Brand",
});

export const Content: Component<NavbarPartProps> = withContext<
  ComponentProps<"div">
>("div", {
  name: "Content",
});

const NavBase: Component<NavbarNavProps> = withContext<ComponentProps<"nav">>(
  "nav",
  {
    name: "Nav",
  },
);

export function Nav(props: NavbarNavProps): JSX.Element {
  const { m } = useLocale();
  const [local, rest] = splitProps(props, ["aria-label"]);

  return (
    <NavBase {...rest} aria-label={m("navbar.label", local["aria-label"])} />
  );
}

export const Actions: Component<NavbarPartProps> = withContext<
  ComponentProps<"div">
>("div", {
  name: "Actions",
});

export const Navbar = Object.assign(Root, {
  Actions,
  Brand,
  Content,
  Nav,
  Root,
});

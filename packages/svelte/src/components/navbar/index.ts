import Actions from "./navbar-actions.svelte";
import Brand from "./navbar-brand.svelte";
import Content from "./navbar-content.svelte";
import Nav from "./navbar-nav.svelte";
import Root from "./navbar-root.svelte";

export const Navbar = Object.assign(Root, {
  Actions,
  Brand,
  Content,
  Nav,
  Root,
});

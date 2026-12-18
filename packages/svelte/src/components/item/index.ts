import Actions from "./item-actions.svelte";
import Content from "./item-content.svelte";
import Description from "./item-description.svelte";
import Footer from "./item-footer.svelte";
import Group from "./item-group.svelte";
import Header from "./item-header.svelte";
import Media from "./item-media.svelte";
import Root from "./item-root.svelte";
import Separator from "./item-separator.svelte";
import Title from "./item-title.svelte";

export const Item = Object.assign(Root, {
  Actions,
  Content,
  Description,
  Footer,
  Group,
  Header,
  Media,
  Separator,
  Title,
});

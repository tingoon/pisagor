import Action from "./card-action.svelte";
import Content from "./card-content.svelte";
import Description from "./card-description.svelte";
import Footer from "./card-footer.svelte";
import Header from "./card-header.svelte";
import Media from "./card-media.svelte";
import Root from "./card-root.svelte";
import Title from "./card-title.svelte";

export const Card = Object.assign(Root, {
  Action,
  Content,
  Description,
  Footer,
  Header,
  Media,
  Title,
});

import Description from "./frame-description.svelte";
import Footer from "./frame-footer.svelte";
import Header from "./frame-header.svelte";
import Panel from "./frame-panel.svelte";
import Root from "./frame-root.svelte";
import Title from "./frame-title.svelte";

export const Frame = Object.assign(Root, {
  Description,
  Footer,
  Header,
  Panel,
  Title,
});

import Root from "./link-box-root.svelte";
import LinkOverlay from "./link-overlay.svelte";

export const LinkBox = Object.assign(Root, {
  Overlay: LinkOverlay,
});

<script lang="ts">
  import type {
    ScrollAreaRootProps,
    ScrollAreaScrollbarProps,
    ScrollAreaThumbProps,
    ScrollAreaViewportProps,
  } from "@ark-ui/svelte";
  import type {
    ScrollAreaContract,
    ScrollAreaRootContract,
  } from "@pisagor/contracts";

  import type { Snippet } from "svelte";

  import ScrollAreaContent from "./scroll-area-content.svelte";
  import ScrollAreaCorner from "./scroll-area-corner.svelte";
  import ScrollAreaRoot from "./scroll-area-root.svelte";
  import ScrollAreaScrollbar from "./scroll-area-scrollbar.svelte";
  import ScrollAreaThumb from "./scroll-area-thumb.svelte";
  import ScrollAreaViewport from "./scroll-area-viewport.svelte";

  type Props = Omit<ScrollAreaRootProps, "children"> &
    ScrollAreaContract & {
      children?: Snippet;
      scrollbarProps?: Omit<
        ScrollAreaScrollbarProps,
        "children" | "orientation"
      >;
      thumbProps?: Omit<ScrollAreaThumbProps, "children">;
      viewportProps?: Omit<ScrollAreaViewportProps, "children">;
    } & ScrollAreaRootContract;

  let {
    scrollFade,
    children,
    class: className,
    classNames,
    scrollbarProps,
    thumbProps,
    viewportProps,
    ...rest
  }: Props = $props();
</script>

<ScrollAreaRoot {...rest} class={className} {scrollFade}>
  <ScrollAreaViewport {...viewportProps} class={classNames?.viewport}>
    <ScrollAreaContent class={classNames?.content}>
      {@render children?.()}
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar
    {...scrollbarProps}
    class={classNames?.scrollbar}
    orientation="vertical"
  >
    <ScrollAreaThumb {...thumbProps} class={classNames?.thumb} />
  </ScrollAreaScrollbar>
  <ScrollAreaScrollbar
    {...scrollbarProps}
    class={classNames?.scrollbar}
    orientation="horizontal"
  >
    <ScrollAreaThumb {...thumbProps} class={classNames?.thumb} />
  </ScrollAreaScrollbar>
  <ScrollAreaCorner class={classNames?.corner} />
</ScrollAreaRoot>

<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { withTimerItemGroupProvider } from "./timer.context";

  type Props = HTMLAttributes<HTMLDivElement> & {
    /**
     * The orientation of the timer item group.
     *
     * @defaultValue "vertical"
     */
    orientation?: "horizontal" | "vertical";
  };

  let { orientation = "vertical", children, ...rest }: Props = $props();
  const root = withTimerItemGroupProvider(() => rest, {
    name: "ItemGroup",
    slot: "itemGroup",
  });
</script>

<div {...root.props} data-orientation={orientation}>
  {@render children?.()}
</div>

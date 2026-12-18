<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { useLocale } from "../provider/context";
  import {
    setNavigationMenuOpenState,
    withProvider,
  } from "./navigation-menu.context";

  type Props = HTMLAttributes<HTMLElement> & {
    children?: Snippet;
  };

  let { children, ...rest }: Props = $props();
  const { m } = useLocale();
  const root = withProvider(() => rest, { name: "Root" });

  let openId = $state<string | null>(null);
  setNavigationMenuOpenState({
    get openId() {
      return openId;
    },
    setOpenId(id) {
      openId = id;
    },
  });
</script>

<nav aria-label={m("navigationMenu.label")} {...root.props}>
  {@render children?.()}
</nav>

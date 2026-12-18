<script lang="ts">
  import type { AnnouncementRootContract } from "@pisagor/contracts";
  import { Ark } from "@ark-ui/svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { withProvider } from "./announcement.context";

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "role"> &
    AnnouncementRootContract & {
      children?: import("svelte").Snippet;
      role?: "status" | "alert";
    };

  let { children, ...rest }: Props = $props();

  const root = withProvider(() => rest, {
    defaultProps: { role: "status" },
    name: "Root",
  });
</script>

<Ark as="div" {...root.props}>
  {@render children?.()}
</Ark>

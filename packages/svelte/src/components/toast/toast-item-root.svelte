<script lang="ts">
  import type { ToastItemRootContract } from "@pisagor/contracts";
  import { Toast as ToastPrimitive, type ToastRootProps } from "@ark-ui/svelte";
  import { withProvider } from "./toast.context";

  type Props = ToastRootProps & ToastItemRootContract;

  let { children, ...rest }: Props = $props();
  const root = withProvider(() => rest, { name: "Item", slot: "item" });
</script>

<ToastPrimitive.Root {...root.props}>
  {@render children?.()}
</ToastPrimitive.Root>

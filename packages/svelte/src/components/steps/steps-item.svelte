<script lang="ts">
  import type { StepsItemRootContract } from "@pisagor/contracts";
  import { Steps as StepsPrimitive, type StepsItemProps } from "@ark-ui/svelte";
  import { withStepsItemProvider } from "./steps.context";

  type Props = StepsItemProps & StepsItemRootContract;

  let { children, ...rest }: Props = $props();
  const root = withStepsItemProvider(() => rest, {
    name: "Item",
    slot: "item",
  });
</script>

<StepsPrimitive.Item {...root.props}>
  {@render children?.()}
</StepsPrimitive.Item>

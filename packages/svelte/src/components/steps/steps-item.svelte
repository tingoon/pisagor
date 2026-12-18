<script lang="ts">
  import { Steps as StepsPrimitive, type StepsItemProps } from "@ark-ui/svelte";
  import { withStepsItemProvider } from "./steps.context";

  type Props = StepsItemProps;

  let { children, ...rest }: Props = $props();
  const root = withStepsItemProvider(() => rest, {
    name: "Item",
    slot: "item",
  });
</script>

<StepsPrimitive.Item {...root.props}>
  {@render children?.()}
</StepsPrimitive.Item>

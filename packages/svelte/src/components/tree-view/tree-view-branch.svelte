<script lang="ts">
  import {
    TreeView as TreeViewPrimitive,
    type TreeViewBranchProps,
  } from "@ark-ui/svelte";
  import { withTreeViewBranchProvider } from "./tree-view.context";

  type Props = TreeViewBranchProps;

  let { children, ...rest }: Props = $props();
  const branch = withTreeViewBranchProvider(() => rest, {
    name: "Branch",
    slot: "branch",
  });
</script>

<TreeViewPrimitive.Branch {...branch.props}>
  {@render children?.()}
</TreeViewPrimitive.Branch>

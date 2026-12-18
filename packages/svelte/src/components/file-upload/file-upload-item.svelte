<script lang="ts">
  import type { FileUploadItemRootContract } from "@pisagor/contracts";
  import {
    FileUpload as FileUploadPrimitive,
    type FileUploadItemProps,
  } from "@ark-ui/svelte";
  import { withFileUploadItemProvider } from "./file-upload.context";

  type Props = FileUploadItemProps & FileUploadItemRootContract;

  let { children, ...rest }: Props = $props();
  const part = withFileUploadItemProvider(() => rest, {
    name: "Item",
    slot: "item",
  });
</script>

<FileUploadPrimitive.Item {...part.props}>
  {@render children?.()}
</FileUploadPrimitive.Item>

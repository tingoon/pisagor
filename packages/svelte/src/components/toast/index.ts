import { toast } from "./toast";
import Item from "./toast-item.svelte";
import ToasterRoot from "./toaster.svelte";

export type { CreateToasterReturn, ToastOptions } from "@ark-ui/svelte";
export { toast };

export const Toaster = Object.assign(ToasterRoot, {
  Item,
});

import Locale from "./locale.svelte";
import Motion from "./motion.svelte";
import ProviderRoot from "./provider.svelte";

export type {
  LocaleConfig,
  LocaleContextValue,
  MessageKey,
  MessageLookup,
  Messages,
  MotionConfig,
  ProviderContextValue,
} from "./context";
export { useLocale, useMotion, useProvider, useProviderValue } from "./context";

export const Provider = Object.assign(ProviderRoot, {
  Locale,
  Motion,
});

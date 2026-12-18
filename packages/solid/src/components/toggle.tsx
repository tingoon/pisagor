import { Toggle as TogglePrimitive, type ToggleRootProps } from "@ark-ui/solid";
import type { ToggleRootContract } from "@pisagor/contracts";
import {
  type ButtonVariantProps,
  buttonRecipe,
  toggleRecipe,
} from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { JSX } from "solid-js";
import { splitProps } from "solid-js";

export interface ToggleProps extends ToggleRootProps, ToggleRootContract {
  variant?: Extract<ButtonVariantProps["variant"], "outline" | "ghost">;
  onValueChange?: (value: boolean) => void;
  buttonRecipe?: typeof buttonRecipe;

  /**
   * Style recipe override.
   *
   * @defaultValue toggleRecipe
   */
  recipe?: typeof toggleRecipe;
}

export function Toggle(props: ToggleProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "size",
    "variant",
    "onPressedChange",
    "onValueChange",
    "recipe",
    "buttonRecipe",
    "class",
  ]);
  const size = () => local.size ?? "md";
  const variant = () => local.variant ?? "ghost";
  const buttonRecipeFn = () => local.buttonRecipe ?? buttonRecipe;
  const recipeFn = () => local.recipe ?? toggleRecipe;

  return (
    <TogglePrimitive.Root
      {...rest}
      class={cn(
        buttonRecipeFn()({ clickEffect: false, variant: variant() }).base(),
        recipeFn()({ size: size() }),
        local.class,
      )}
      onPressedChange={
        local.onPressedChange || local.onValueChange
          ? (pressed) => {
              local.onPressedChange?.(pressed);
              local.onValueChange?.(pressed);
            }
          : undefined
      }
    />
  );
}

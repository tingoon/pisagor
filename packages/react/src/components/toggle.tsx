import { Toggle as ArkToggle } from "@ark-ui/react/toggle";
import type { ToggleRootContract } from "@pisagor/contracts";
import {
  type ButtonVariantProps,
  buttonRecipe,
  toggleRecipe,
} from "@pisagor/recipes";

import { cn } from "@pisagor/utils";

export interface ToggleProps extends ArkToggle.RootProps, ToggleRootContract {
  /**
   * The variant of the toggle
   *
   * @defaultValue "ghost"
   */
  variant?: Extract<ButtonVariantProps["variant"], "outline" | "ghost">;
  /**
   * Button style recipe. Defaults to `buttonRecipe` from
   * `@pisagor/recipes/button`.
   *
   * @defaultValue buttonRecipe
   */
  buttonRecipe?: typeof buttonRecipe;

  /**
   * Style recipe override.
   *
   * @defaultValue toggleRecipe
   */
  recipe?: typeof toggleRecipe;
}

// #region Component
export function Toggle({
  size = "md",
  variant = "ghost",
  recipe = toggleRecipe,
  buttonRecipe: buttonRecipeProp = buttonRecipe,
  className,
  ...rest
}: ToggleProps) {
  return (
    <ArkToggle.Root
      {...rest}
      className={cn(
        buttonRecipeProp({ clickEffect: false, variant }).base(),
        recipe({ size }),
        className,
      )}
    />
  );
}
// #endregion

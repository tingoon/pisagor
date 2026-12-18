import { CircleNotchIcon } from "@phosphor-icons/react";
import { spinnerRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { useLocale } from "./provider/context";

type SpinnerProps = ComponentProps<"svg"> & {
  /**
   * Style recipe override.
   *
   * @defaultValue spinnerRecipe
   */
  recipe?: typeof spinnerRecipe;
};

// #region Component
export function Spinner({
  "aria-label": ariaLabel,
  recipe = spinnerRecipe,
  className,
  ...rest
}: SpinnerProps) {
  const { m } = useLocale();

  return (
    <CircleNotchIcon
      {...rest}
      aria-label={m("spinner.loading", ariaLabel)}
      className={recipe({ className })}
      data-spinner-root=""
      role="img"
    />
  );
}
// #endregion

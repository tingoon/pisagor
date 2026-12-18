import { visuallyHiddenRecipe } from "@pisagor/recipes";
import type { ComponentProps, JSX } from "solid-js";
import { splitProps } from "solid-js";

export type VisuallyHiddenProps = ComponentProps<"span"> & {
  recipe?: typeof visuallyHiddenRecipe;
};

export function VisuallyHidden(props: VisuallyHiddenProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class", "recipe"]);
  const recipeFn = () => local.recipe ?? visuallyHiddenRecipe;

  return (
    <span
      {...rest}
      class={recipeFn()({ class: local.class })}
      data-visually-hidden-root=""
    />
  );
}

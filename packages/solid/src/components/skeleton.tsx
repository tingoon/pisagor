import type { SkeletonRootContract } from "@pisagor/contracts";
import { skeletonRecipe } from "@pisagor/recipes";
import type { ComponentProps, JSX } from "solid-js";
import { For, splitProps } from "solid-js";

export type SkeletonRootProps = ComponentProps<"div"> & SkeletonRootContract;
export interface SkeletonTextProps
  extends ComponentProps<"div">, SkeletonRootContract {
  lines?: number;

  /**
   * Style recipe override.
   *
   * @defaultValue skeletonRecipe
   */
  recipe?: typeof skeletonRecipe;
}

export type SkeletonCircleProps = ComponentProps<"div"> & SkeletonRootContract;

function Root(props: SkeletonRootProps): JSX.Element {
  const [local, rest] = splitProps(props, ["recipe", "size", "class"]);
  const slots = () =>
    (local.recipe ?? skeletonRecipe)({ size: local.size ?? "md" });

  return (
    <div
      {...rest}
      class={slots().base({ class: local.class })}
      data-skeleton-root=""
    />
  );
}

function Circle(props: SkeletonCircleProps): JSX.Element {
  const [local, rest] = splitProps(props, ["recipe", "size", "class"]);
  const slots = () =>
    (local.recipe ?? skeletonRecipe)({ size: local.size ?? "md" });

  return (
    <div
      {...rest}
      class={slots().circle({ class: local.class })}
      data-skeleton-circle=""
    />
  );
}

function Text(props: SkeletonTextProps): JSX.Element {
  const [local, rest] = splitProps(props, ["lines", "recipe", "size", "class"]);
  const slots = () =>
    (local.recipe ?? skeletonRecipe)({ size: local.size ?? "md" });
  const lines = () => local.lines ?? 2;

  return (
    <div
      {...rest}
      class={slots().text({ class: local.class })}
      data-skeleton-text=""
    >
      <For each={Array.from({ length: lines() }, (_, index) => index)}>
        {(index) => <div class={slots().line()} data-index={index} />}
      </For>
    </div>
  );
}

export const Skeleton = Object.assign(Root, {
  Circle,
  Text,
});

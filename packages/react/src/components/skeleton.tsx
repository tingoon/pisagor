import type { SkeletonRootContract } from "@pisagor/contracts";
import { skeletonRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef } from "react";

export interface SkeletonTextProps
  extends ComponentPropsWithRef<"div">, SkeletonRootContract {
  /**
   * The number of lines of the skeleton text.
   *
   * @defaultValue 1
   */
  lines?: number;
}

export type SkeletonRootProps = ComponentPropsWithRef<"div"> &
  SkeletonRootContract & {
    recipe?: typeof skeletonRecipe;
  };

export type SkeletonCircleProps = ComponentPropsWithRef<"div"> &
  SkeletonRootContract;

// #region Anatomy
function Root({
  size = "md",
  recipe = skeletonRecipe,
  className,
  ...rest
}: SkeletonRootProps) {
  const slots = recipe({ size });

  return (
    <div
      {...rest}
      className={slots.root({ className })}
      data-skeleton-root=""
    />
  );
}

function Circle({
  size = "md",
  recipe = skeletonRecipe,
  className,
  ...rest
}: SkeletonCircleProps) {
  const slots = recipe({ size });

  return (
    <div
      {...rest}
      className={slots.circle({ className })}
      data-skeleton-circle=""
    />
  );
}

function Text({
  size = "md",
  lines = 2,
  recipe = skeletonRecipe,
  className,
  ...rest
}: SkeletonTextProps) {
  const slots = recipe({ size });

  return (
    <div {...rest} className={slots.text({ className })} data-skeleton-text="">
      {Array.from({ length: lines }).map((_, index) => {
        const key = `skeleton-text-${index}`;

        return <div className={slots.line()} key={key} />;
      })}
    </div>
  );
}
// #endregion

// #region Display Names
Root.displayName = "Skeleton";
Circle.displayName = "Skeleton.Circle";
Text.displayName = "Skeleton.Text";
// #endregion

export const Skeleton = Object.assign(Root, {
  Circle,
  Text,
});

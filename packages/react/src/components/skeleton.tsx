import type { SkeletonRootContract } from "@pisagor/contracts";
import { skeletonRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef } from "react";

// #region Types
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
  SkeletonRootContract;

export type SkeletonCircleProps = ComponentPropsWithRef<"div"> &
  SkeletonRootContract;
// #endregion

// #region Anatomy
export function SkeletonRoot({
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
      data-part="root"
      data-scope="skeleton"
    />
  );
}

export function SkeletonCircle({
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
      data-part="circle"
      data-scope="skeleton"
    />
  );
}

export function SkeletonText({
  size = "md",
  lines = 2,
  recipe = skeletonRecipe,
  className,
  ...rest
}: SkeletonTextProps) {
  const slots = recipe({ size });

  return (
    <div
      {...rest}
      className={slots.text({ className })}
      data-part="text"
      data-scope="skeleton"
    >
      {Array.from({ length: lines }).map((_, index) => {
        const key = `skeleton-text-${index}`;

        return <div className={slots.line()} key={key} />;
      })}
    </div>
  );
}
// #endregion

// #region Display Names
SkeletonRoot.displayName = "Skeleton";
SkeletonCircle.displayName = "Skeleton.Circle";
SkeletonText.displayName = "Skeleton.Text";
// #endregion

export const Skeleton = Object.assign(SkeletonRoot, {
  Circle: SkeletonCircle,
  Text: SkeletonText,
});

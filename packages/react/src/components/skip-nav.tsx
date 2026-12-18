import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import { skipNavRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";

import { useLocale } from "./provider/context";

export interface SkipNavLinkProps extends HTMLArkProps<"a"> {
  /**
   * The id of the element to skip to.
   *
   * @remarks
   *   Must match the `id` on the paired `Content`.
   * @defaultValue "skip-nav-content"
   */
  id?: string;

  /**
   * Style recipe override.
   *
   * @defaultValue skipNavRecipe
   */
  recipe?: typeof skipNavRecipe;
}

export interface SkipNavContentProps extends ComponentProps<"div"> {
  /**
   * The id that Link links to.
   *
   * @remarks
   *   Must match the `id` passed to the paired `Link`.
   * @defaultValue "skip-nav-content"
   */
  id?: string;
}

// #region Anatomy
const SKIP_NAV_ID = "skip-nav-content";

export function Link({
  children,
  id = SKIP_NAV_ID,
  recipe = skipNavRecipe,
  className,
  ...rest
}: SkipNavLinkProps) {
  const { m } = useLocale();
  const slots = recipe();

  return (
    <ark.a
      {...rest}
      className={slots.link({ className })}
      data-skip-nav-link=""
      href={`#${id}`}
    >
      {m("skipNav.label", children)}
    </ark.a>
  );
}

export function Content({
  id = SKIP_NAV_ID,
  recipe = skipNavRecipe,
  className,
  ...rest
}: SkipNavContentProps) {
  const slots = recipe();

  return (
    <div
      {...rest}
      className={slots.content({ className })}
      data-skip-nav-content=""
      id={id}
      tabIndex={-1}
    />
  );
}
// #endregion

// #region Display Names
Link.displayName = "SkipNav.Link";
Content.displayName = "SkipNav.Content";
// #endregion

export const SkipNav = {
  Content,
  Link,
};

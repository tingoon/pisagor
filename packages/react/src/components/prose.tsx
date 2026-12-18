import { proseRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";

export interface ProseProps extends Omit<
  ComponentProps<"div">,
  "dangerouslySetInnerHTML"
> {
  /**
   * Trusted HTML content rendered via `dangerouslySetInnerHTML`.
   *
   * @remarks
   *   When set, `children` is ignored. Only pass sanitized / trusted markup
   *   (for example CMS content from your own database).
   */
  html?: string;
  /**
   * Sanitizer applied to `html` before rendering, for example `(html) =>
   * DOMPurify.sanitize(html)`. Recommended for user-generated content.
   */
  sanitize?: (html: string) => string;

  /**
   * Style recipe override.
   *
   * @defaultValue proseRecipe
   */
  recipe?: typeof proseRecipe;
}

// #region Component
export function Prose({
  children,
  html,
  sanitize,
  recipe = proseRecipe,
  className,
  ...rest
}: ProseProps) {
  return (
    <div
      {...rest}
      {...(html
        ? {
            dangerouslySetInnerHTML: {
              __html: sanitize ? sanitize(html) : html,
            },
          }
        : { children })}
      className={recipe({ className })}
      data-prose-root=""
    />
  );
}
// #endregion

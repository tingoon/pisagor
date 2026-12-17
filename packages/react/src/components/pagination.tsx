import {
  Pagination as ArkPagination,
  usePaginationContext,
} from "@ark-ui/react/pagination";
import type { PaginationRootProps as PaginationRootPrimitiveProps } from "@ark-ui/react/pagination";
import {
  CaretLeftIcon,
  CaretRightIcon,
  DotsThreeIcon,
} from "@phosphor-icons/react";
import type {
  PaginationContract,
  PaginationRootContract,
} from "@pisagor/contracts";
import { paginationRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../internal";
import { Button, type ButtonProps } from "./button";
import { useLocale } from "./provider/context";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Pagination",
  recipe: paginationRecipe,
});
// #endregion

// #region Types
export type PaginationRootProps = PaginationRootPrimitiveProps &
  PaginationRootContract;

export interface PaginationProps
  extends Omit<PaginationRootProps, "children">, PaginationContract {}

export interface PaginationItemLinkProps extends ButtonProps {
  /** The page number to link to. */
  page?: "previous" | "next" | number;
  /**
   * Builds the link URL for a page.
   *
   * @defaultValue (page) => `?page=${page}`
   */
  getHref?: (page: number) => string;
}
// #endregion

// #region Anatomy
const Root = withProvider(ArkPagination.Root, "root");

const PrevTrigger = withContext(ArkPagination.PrevTrigger, "prevTrigger");

const NextTrigger = withContext(ArkPagination.NextTrigger, "nextTrigger");

const Item = withContext(ArkPagination.Item, "item");

const Ellipsis = withContext(ArkPagination.Ellipsis, "ellipsis");

/** Link styled as a page button; for URL-driven pagination. Not an Ark part. */
function ItemLink({
  page,
  getHref = (value) => `?page=${value}`,
  children,
  ...rest
}: PaginationItemLinkProps) {
  const pagination = usePaginationContext();

  const pageValue = () => {
    if (page === "previous") {
      return pagination.previousPage;
    }

    if (page === "next") {
      return pagination.nextPage;
    }

    return page;
  };

  if (typeof page === "number") {
    return (
      <Button
        {...rest}
        variant="outline"
        render={
          <a
            aria-current={page === pagination.page ? "page" : undefined}
            href={getHref(pageValue() ?? 1)}
          >
            {children}
          </a>
        }
      />
    );
  }

  return (
    <Button
      {...rest}
      variant="ghost"
      render={<a href={getHref(pageValue() ?? 1)}>{children}</a>}
    />
  );
}

// #endregion

// #region Shorthand
export function PaginationShorthand({ classNames, ...rest }: PaginationProps) {
  const { m } = useLocale();

  return (
    <Root {...rest}>
      <PrevTrigger
        className={classNames?.prevTrigger}
        render={
          <Button variant="ghost">
            <CaretLeftIcon />
            {m("pagination.previous")}
          </Button>
        }
      />

      <ArkPagination.Context>
        {({ pages }) =>
          pages.map((page, index) => {
            if (page.type === "page") {
              return (
                <Item
                  className={classNames?.item}
                  key={page.value}
                  type="page"
                  value={page.value}
                  render={
                    <Button size="icon-md" variant="ghost">
                      {page.value}
                    </Button>
                  }
                />
              );
            }

            const previousPage = pages
              .slice(0, index)
              .findLast((item) => item.type === "page");
            const nextPage = pages
              .slice(index + 1)
              .find((item) => item.type === "page");
            const ellipsisKey = `ellipsis-${previousPage?.value ?? "start"}-${nextPage?.value ?? "end"}`;

            return (
              <Ellipsis
                className={classNames?.ellipsis}
                index={index}
                key={ellipsisKey}
              >
                <DotsThreeIcon />
              </Ellipsis>
            );
          })
        }
      </ArkPagination.Context>

      <NextTrigger
        className={classNames?.nextTrigger}
        render={
          <Button variant="ghost">
            {m("pagination.next")}
            <CaretRightIcon />
          </Button>
        }
      />
    </Root>
  );
}
// #endregion

export type {
  PaginationContextProps,
  PaginationEllipsisProps,
  PaginationItemProps,
  PaginationNextTriggerProps,
  PaginationPrevTriggerProps,
} from "@ark-ui/react/pagination";

export const Pagination = Object.assign(PaginationShorthand, {
  Context: ArkPagination.Context,
  Ellipsis,
  Item,
  ItemLink,
  NextTrigger,
  PrevTrigger,
  Root,
});

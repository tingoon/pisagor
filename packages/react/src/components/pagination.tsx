import {
  Pagination as ArkPagination,
  usePaginationContext,
} from "@ark-ui/react/pagination";
import {
  CaretLeftIcon,
  CaretRightIcon,
  DotsThreeIcon,
} from "@phosphor-icons/react";
import { paginationRecipe } from "@pisagor/recipes";
import type { ComponentProps } from "react";
import { createSlotContext } from "../utils";
import { Button, type ButtonProps } from "./button";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Pagination",
  recipe: paginationRecipe,
});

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

// #region Shorthand
export interface PaginationProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {}

function PaginationShorthand({ ...rest }: PaginationProps) {
  const { m } = useLocale();

  return (
    <Root {...rest}>
      <PrevTrigger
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
              <Ellipsis index={index} key={ellipsisKey}>
                <DotsThreeIcon />
              </Ellipsis>
            );
          })
        }
      </ArkPagination.Context>

      <NextTrigger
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

export const Pagination = Object.assign(PaginationShorthand, {
  Context: ArkPagination.Context,
  Ellipsis,
  Item,
  ItemLink,
  NextTrigger,
  PrevTrigger,
  Root,
});

import { ark } from "@ark-ui/react/factory";
import type { HTMLArkProps } from "@ark-ui/react/factory";
import { CaretRightIcon } from "@phosphor-icons/react";
import type {
  BreadcrumbContract,
  BreadcrumbPresetItem as BaseBreadcrumbPresetItem,
} from "@pisagor/contracts";
import { breadcrumbItemRecipe, breadcrumbRecipe } from "@pisagor/recipes";
import type { ComponentProps, ComponentPropsWithRef, ReactNode } from "react";
import { Fragment } from "react";
import { cn } from "@pisagor/utils";
import { createSlotContext } from "../utils";
import { useLocale } from "./provider/context";

interface PresetItem extends Omit<BaseBreadcrumbPresetItem, "label"> {
  label: ReactNode;
}

export interface BreadcrumbRootProps extends ComponentPropsWithRef<"nav"> {
  /**
   * Accessible label for the breadcrumb navigation landmark.
   *
   * @defaultValue "Breadcrumb"
   */
  "aria-label"?: string;
}

// #region Anatomy
const {
  withContext: withBreadcrumbContext,
  withProvider: withBreadcrumbProvider,
} = createSlotContext({
  name: "Breadcrumb",
  recipe: breadcrumbRecipe,
});

const {
  withContext: withBreadcrumbItemContext,
  withProvider: withBreadcrumbItemProvider,
} = createSlotContext({
  name: "Item",
  recipe: breadcrumbItemRecipe,
});

const RootBase = withBreadcrumbProvider("nav", "root");

/** Navigation landmark with a localized default `aria-label`. */
function Root({ "aria-label": ariaLabel, ...rest }: BreadcrumbRootProps) {
  const { m } = useLocale();

  return <RootBase {...rest} aria-label={m("breadcrumb.label", ariaLabel)} />;
}

const List = withBreadcrumbContext("ol", {
  slot: "list",
  defaultProps: { role: "list" },
});

export type BreadcrumbItemProps = ComponentProps<typeof Root>;

const Item = withBreadcrumbItemProvider("li", {
  slot: "item",
  name: "Item",
});

const Link = withBreadcrumbItemContext(ark.a, {
  slot: "link",
  defaultProps: { "data-breadcrumb-item-link": "" },
});

const Page = withBreadcrumbItemContext("span", {
  slot: "page",
  defaultProps: { "aria-current": "page" },
});

const Separator = withBreadcrumbContext("li", {
  slot: "separator",
  defaultProps: { "aria-hidden": "true", role: "presentation" },
});

const EllipsisBase = withBreadcrumbContext("span", "ellipsis");

/**
 * Collapsed-items marker; render your icon inside. Adds localized screen-reader
 * text.
 */
function Ellipsis({ children, ...rest }: ComponentProps<typeof EllipsisBase>) {
  const { m } = useLocale();

  return (
    <EllipsisBase {...rest}>
      {children}
      <span className="sr-only">{m("breadcrumb.more")}</span>
    </EllipsisBase>
  );
}
// #endregion

// #region Shorthand
export interface BreadcrumbProps
  extends Omit<BreadcrumbRootProps, "children">, BreadcrumbContract {
  items?: PresetItem[];
  /**
   * Separator content between items.
   *
   * @defaultValue <CaretRightIcon/>
   */
  separator?: ReactNode;
}

function BreadcrumbShorthand({
  className,
  items,
  separator = <CaretRightIcon />,
  ...rest
}: BreadcrumbProps) {
  return (
    <Root {...rest} className={className}>
      {items && (
        <List>
          {items.map((item, index) => (
            <Fragment
              key={
                item.href ??
                (typeof item.label === "string" ? item.label : `item-${index}`)
              }
            >
              {index > 0 && <Separator>{separator}</Separator>}
              <Item>
                {item.isCurrentPage ? (
                  <Page>{item.label}</Page>
                ) : item.href ? (
                  <Link href={item.href}>{item.label}</Link>
                ) : (
                  item.label
                )}
              </Item>
            </Fragment>
          ))}
        </List>
      )}
    </Root>
  );
}
// #endregion

// #region Display Names
Root.displayName = "Breadcrumb.Root";
BreadcrumbShorthand.displayName = "Breadcrumb";
Ellipsis.displayName = "Breadcrumb.Ellipsis";
// #endregion

export const Breadcrumb = Object.assign(BreadcrumbShorthand, {
  Ellipsis,
  Item,
  Link,
  List,
  Page,
  Root,
  Separator,
});

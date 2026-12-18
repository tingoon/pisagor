import { ark, type HTMLArkProps } from "@ark-ui/solid";
import type {
  BreadcrumbContract,
  BreadcrumbPresetItem as BaseBreadcrumbPresetItem,
  BreadcrumbRootContract,
} from "@pisagor/contracts";
import { breadcrumbItemRecipe, breadcrumbRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { JSX } from "solid-js";
import { For, Show, splitProps } from "solid-js";
import { CaretRightIcon, createSlotContext } from "../internal";
import { useLocale } from "./provider/context";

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
// #endregion

// #region Types
interface BreadcrumbPresetItem extends Omit<BaseBreadcrumbPresetItem, "label"> {
  label: JSX.Element;
}

export type BreadcrumbListProps = HTMLArkProps<"ol">;
export type BreadcrumbLinkProps = HTMLArkProps<"a">;
export type BreadcrumbPageProps = HTMLArkProps<"span">;
export type BreadcrumbSeparatorProps = HTMLArkProps<"li">;
export type BreadcrumbEllipsisProps = HTMLArkProps<"span">;

export interface BreadcrumbRootProps
  extends HTMLArkProps<"nav">, BreadcrumbRootContract {
  /**
   * Accessible label for the breadcrumb navigation landmark.
   *
   * @defaultValue "Breadcrumb"
   */
  "aria-label"?: string;
}

export type BreadcrumbItemRootProps = HTMLArkProps<"li">;

export type BreadcrumbItemProps = BreadcrumbItemRootProps;
const RootBase = withBreadcrumbProvider<BreadcrumbRootProps>(ark.nav, {
  name: "Root",
  slot: "root",
});

/** Navigation landmark with a localized default `aria-label`. */
function Root(props: BreadcrumbRootProps): JSX.Element {
  const { m } = useLocale();
  const [local, rest] = splitProps(props, ["aria-label"]);

  return (
    <RootBase
      {...rest}
      aria-label={m("breadcrumb.label", local["aria-label"])}
    />
  );
}

const List = withBreadcrumbContext<BreadcrumbListProps>(ark.ol, {
  defaultProps: { role: "list" },
  name: "List",
});

const Item = withBreadcrumbItemProvider<BreadcrumbItemRootProps>(ark.li, {
  name: "Item",
  slot: "item",
});

const Link = withBreadcrumbItemContext<BreadcrumbLinkProps>(ark.a, {
  name: "Link",
});

const Page = withBreadcrumbItemContext<BreadcrumbPageProps>(ark.span, {
  defaultProps: { "aria-current": "page" },
  name: "Page",
});

const Separator = withBreadcrumbContext<BreadcrumbSeparatorProps>(ark.li, {
  defaultProps: { "aria-hidden": "true", role: "presentation" },
  name: "Separator",
});

const EllipsisBase = withBreadcrumbContext<BreadcrumbEllipsisProps>(ark.span, {
  name: "Ellipsis",
});

/**
 * Collapsed-items marker; render your icon inside. Adds localized screen-reader
 * text.
 */
function Ellipsis(props: BreadcrumbEllipsisProps): JSX.Element {
  const { m } = useLocale();
  const [local, rest] = splitProps(props, ["children"]);

  return (
    <EllipsisBase {...rest}>
      {local.children}
      <span class="sr-only">{m("breadcrumb.more")}</span>
    </EllipsisBase>
  );
}
// #endregion

// #region Shorthand
export interface BreadcrumbProps
  extends Omit<BreadcrumbRootProps, "children">, BreadcrumbContract {
  items?: BreadcrumbPresetItem[];
  /**
   * Separator content between items.
   *
   * @defaultValue <CaretRightIcon />
   */
  separator?: JSX.Element;
}

function BreadcrumbShorthand(props: BreadcrumbProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "class",
    "classNames",
    "items",
    "separator",
  ]);
  const separator = () =>
    "separator" in local ? local.separator : <CaretRightIcon />;

  return (
    <Root {...rest} class={cn(local.classNames?.root, local.class)}>
      <Show when={local.items}>
        {(items) => (
          <List class={local.classNames?.list}>
            <For each={items()}>
              {(item, index) => (
                <>
                  <Show when={index() > 0}>
                    <Separator class={local.classNames?.separator}>
                      {separator()}
                    </Separator>
                  </Show>
                  <Item>
                    <Show
                      fallback={
                        <Show fallback={item.label} when={item.href}>
                          <Link href={item.href}>{item.label}</Link>
                        </Show>
                      }
                      when={item.isCurrentPage}
                    >
                      <Page>{item.label}</Page>
                    </Show>
                  </Item>
                </>
              )}
            </For>
          </List>
        )}
      </Show>
    </Root>
  );
}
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

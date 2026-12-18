import { ark, type HTMLArkProps } from "@ark-ui/solid";
import type { ItemRootContract } from "@pisagor/contracts";
import { type ItemVariantProps, itemRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { createMemo, splitProps } from "solid-js";
import { createSlotContext } from "../../internal";
import { useItemGroup } from "./item-group.context";

export type ItemFooterProps = ComponentProps<"div">;
export type ItemDescriptionProps = ComponentProps<"p">;
export type ItemTitleProps = ComponentProps<"div">;
export type ItemContentProps = ComponentProps<"div">;
export type ItemHeaderProps = ComponentProps<"div">;
// #region Anatomy
const {
  Context: ItemStylesContext,
  useStyles,
  withContext,
} = createSlotContext({ name: "Item", recipe: itemRecipe });
// #endregion

export type ItemProps = HTMLArkProps<"div"> &
  ItemRootContract & {
    recipe?: typeof itemRecipe;
  };

export type ItemMediaProps = ComponentProps<"div"> & ItemVariantProps;
export type ItemActionsProps = ComponentProps<"div">;
/** Inherits `variant` from the nearest ItemGroup when not set. */
export function Root(props: ItemProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "variant",
    "recipe",
    "size",
    "class",
  ]);
  const group = useItemGroup();
  const variant = () => local.variant ?? group?.variant ?? "default";
  const resolved = () => ({
    ...itemRecipe.defaultVariants,
    ...local.recipe?.defaultVariants,
    variant: variant(),
    ...(local.size ? { size: local.size } : {}),
  });
  const slots = createMemo(() => (local.recipe ?? itemRecipe)(resolved()));

  return (
    <ItemStylesContext
      value={{
        get slots() {
          return slots();
        },
        get variants() {
          return resolved();
        },
      }}
    >
      <ark.div
        {...rest}
        class={slots().base({ class: local.class })}
        data-item-root=""
        data-variant={variant()}
      />
    </ItemStylesContext>
  );
}

export function Media(props: ItemMediaProps): JSX.Element {
  const [local, rest] = splitProps(props, ["variant", "children", "class"]);
  const styles = useStyles();
  const variant = () => local.variant ?? "default";

  return (
    <div
      {...rest}
      class={styles.slots.media({ class: local.class, variant: variant() })}
      data-item-media=""
      data-variant={variant()}
    >
      {local.children}
    </div>
  );
}

export const Content: Component<ItemContentProps> = withContext<
  ComponentProps<"div">
>("div", {
  name: "Content",
});

export const Title: Component<ItemTitleProps> = withContext<
  ComponentProps<"div">
>("div", {
  name: "Title",
});

export const Description: Component<ItemDescriptionProps> = withContext<
  ComponentProps<"p">
>("p", { name: "Description" });

export const Actions: Component<ItemActionsProps> = withContext<
  ComponentProps<"div">
>("div", {
  name: "Actions",
});

export const Header: Component<ItemHeaderProps> = withContext<
  ComponentProps<"div">
>("div", {
  name: "Header",
});

export const Footer: Component<ItemFooterProps> = withContext<
  ComponentProps<"div">
>("div", {
  name: "Footer",
});

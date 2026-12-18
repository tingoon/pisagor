import type { KbdGroupRootContract, KbdRootContract } from "@pisagor/contracts";
import { kbdGroupRecipe, kbdRecipe } from "@pisagor/recipes";
import type { ComponentProps, JSX } from "solid-js";
import { splitProps } from "solid-js";

export type KbdProps = ComponentProps<"kbd"> &
  KbdRootContract & {
    recipe?: typeof kbdRecipe;
  };

export type KbdGroupProps = ComponentProps<"div"> & KbdGroupRootContract;

function Root(props: KbdProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "class",
    "recipe",
    "size",
    "variant",
  ]);

  return (
    <kbd
      {...rest}
      class={(local.recipe ?? kbdRecipe)({
        class: local.class,
        size: local.size ?? "md",
        variant: local.variant,
      })}
      data-kbd-root=""
    />
  );
}

function Group(props: KbdGroupProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class", "recipe"]);

  return (
    <div
      {...rest}
      class={(local.recipe ?? kbdGroupRecipe)({ class: local.class })}
      data-kbd-group=""
    />
  );
}

export const Kbd = Object.assign(Root, {
  Group,
});

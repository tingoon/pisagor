import { tv, type VariantProps } from "tailwind-variants";

export const listboxRecipe = tv({
  slots: {
    root: ["w-full", "flex flex-col gap-1.5", "text-foreground"],
    content: [
      "w-full",
      "flex flex-col gap-1",
      "outline-hidden",
      "overflow-hidden",
      "data-[orientation=horizontal]:max-h-none data-[orientation=horizontal]:flex-row",
    ],
    empty: ["px-2 py-1.5", "text-muted-foreground text-center text-sm"],
    itemGroup: ["flex flex-col gap-1"],
    itemGroupLabel: [
      "px-2.5 py-2",
      "text-muted-foreground font-medium",
      "pointer-events-none",
    ],
    valueText: "font-normal",
  },
});

export const listboxItemRecipe = tv({
  defaultVariants: {
    /** Visual emphasis. */
    variant: "default",
  },
  slots: {
    item: [
      "group/listbox-item",
      "relative",
      "flex items-center gap-2",
      "px-2.5 py-2",
      "rounded-lg",
      "text-sm select-none",
      "cursor-pointer",
      "outline-hidden",
      "data-disabled:pointer-events-none data-disabled:opacity-64",
      "[&_svg:not([class*='text-'])]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
    ],
    itemIndicator: [
      "flex shrink-0 items-center justify-center",
      "[&_svg]:text-primary!",
      "zoom-in-95 fade-in-0 animate-in",
      "motion-reduce:animate-none!",
    ],
    itemText: [
      "min-w-0",
      "flex-1",
      "text-ellipsis whitespace-nowrap",
      "overflow-hidden",
    ],
  },
  variants: {
    variant: {
      default: {
        item: [
          "text-popover-foreground",
          "data-[state=checked]:bg-accent data-[state=checked]:text-accent-foreground",
          "hover:bg-accent hover:text-accent-foreground",
          "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
        ],
      },
      destructive: {
        item: [
          "text-destructive",
          "hover:bg-destructive/10",
          "data-highlighted:bg-destructive/10",
          "**:[svg]:text-destructive!",
        ],
      },
    },
  },
});

export type ListboxRecipeFn = typeof listboxRecipe;
export type ListboxRecipe = ReturnType<ListboxRecipeFn>;
export type ListboxRecipeSlot = keyof ListboxRecipe;

export type ListboxItemRecipeFn = typeof listboxItemRecipe;
export type ListboxItemVariantProps = VariantProps<ListboxItemRecipeFn>;
export type ListboxItemRecipe = ReturnType<ListboxItemRecipeFn>;
export type ListboxItemRecipeSlot = keyof ListboxItemRecipe;

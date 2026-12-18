import { tv, type VariantProps } from "tailwind-variants";

export const fileRecipe = tv({
  defaultVariants: {
    /** Visual emphasis. */
    variant: "icon",
  },
  slots: {
    actions: ["flex shrink-0 items-center gap-1"],
    root: [
      "group/file",
      "inline-flex w-full min-w-0 items-center gap-3",
      "border-border/50 bg-card rounded-2xl border p-2",
      "text-sm",
    ],
    content: ["min-w-0 flex-1 overflow-hidden"],
    media: [
      "flex shrink-0 items-center justify-center overflow-hidden",
      "bg-muted text-muted-foreground rounded-lg",
    ],
    meta: ["text-muted-foreground inline text-xs"],
    name: ["text-foreground truncate font-medium"],
    size: [
      "text-muted-foreground inline text-xs tabular-nums",
      "[:where([data-file-meta])+&]:before:mx-1.5",
      "[:where([data-file-meta])+&]:before:inline-block",
      "[:where([data-file-meta])+&]:before:size-0.75",
      "[:where([data-file-meta])+&]:before:rounded-full",
      "[:where([data-file-meta])+&]:before:bg-current",
      "[:where([data-file-meta])+&]:before:align-middle",
      "[:where([data-file-meta])+&]:before:opacity-50",
      "[:where([data-file-meta])+&]:before:content-['']",
    ],
  },
  variants: {
    variant: {
      icon: {
        media: "size-10 [&_svg:not([class*='size-'])]:size-5",
      },
      image: {
        media: "size-10 [&_img]:size-full [&_img]:object-cover",
      },
    },
  },
});

export type FileRecipeFn = typeof fileRecipe;
export type FileVariantProps = VariantProps<FileRecipeFn>;
export type FileRecipe = ReturnType<FileRecipeFn>;
export type FileRecipeSlot = keyof FileRecipe;

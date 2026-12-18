import { tv, type VariantProps } from "tailwind-variants";

export const frameRecipe = tv({
  defaultVariants: {
    /** Size scale. */
    size: "md",
  },
  slots: {
    root: [
      "relative",
      "p-1",
      "flex flex-col",
      "bg-muted/72",
      "rounded-2xl",
      "*:[[data-frame-panel]+[data-frame-panel]]:mt-1",
    ],
    panel: [
      "relative",
      "p-5",
      "bg-card",
      "border-border/50 rounded-xl border shadow-xs",
    ],
    description: ["text-muted-foreground text-sm leading-relaxed"],
    footer: ["px-5 py-4"],
    header: ["flex flex-col", "px-5 py-4"],
    title: ["text-sm font-semibold tracking-tight"],
  },
  variants: {
    size: {
      lg: {
        root: "p-1.5",
        panel: "p-6",
        footer: "px-6 py-5",
        header: "px-6 py-5",
        title: "text-base",
      },
      md: {},
      sm: {
        root: "p-0.5",
        panel: "p-4",
        footer: "px-4 py-3",
        header: "px-4 py-3",
      },
    },
  },
});

export type FrameRecipeFn = typeof frameRecipe;
export type FrameRecipe = ReturnType<FrameRecipeFn>;
export type FrameRecipeSlot = keyof FrameRecipe;
export type FrameVariantProps = VariantProps<FrameRecipeFn>;

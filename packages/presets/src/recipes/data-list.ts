import { tv } from "tailwind-variants";

export const dataListRecipe = tv({
  base: ["group/data-list", "flex flex-col gap-1", "text-sm"],
});

export const dataListItemRecipe = tv({
  slots: {
    item: [
      "flex gap-4 py-2",
      "group-data-[orientation=horizontal]/data-list:flex-row group-data-[orientation=horizontal]/data-list:items-center",
      "group-data-[orientation=vertical]/data-list:flex-col group-data-[orientation=vertical]/data-list:gap-1",
    ],
    itemLabel: [
      "min-w-24 shrink-0",
      "text-muted-foreground font-medium",
      "group-data-[orientation=vertical]/data-list:min-w-0",
    ],
    itemValue: ["flex-1", "text-foreground"],
  },
});

export type DataListRecipeFn = typeof dataListRecipe;
export type DataListRecipe = ReturnType<DataListRecipeFn>;
export type DataListRecipeSlot = keyof DataListRecipe;

export type DataListItemRecipeFn = typeof dataListItemRecipe;
export type DataListItemRecipe = ReturnType<DataListItemRecipeFn>;
export type DataListItemRecipeSlot = keyof DataListItemRecipe;

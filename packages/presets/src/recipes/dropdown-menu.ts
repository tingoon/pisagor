import { tv, type VariantProps } from "tailwind-variants";

export const dropdownMenuRecipe = tv({
  slots: {
    arrow: [],
    arrowTip: ["border-s border-t"],
    root: [],
    sub: [],
    content: [
      "z-[calc(var(--z-index-popover)+var(--nested-layer-count,0))]",
      "max-h-(--available-height) not-[class*='w-']:min-w-32",
      "p-1",
      "bg-popover",
      "text-popover-foreground",
      "border-border/50 rounded-2xl border shadow-md",
      "origin-(--transform-origin)",
      "outline-hidden",
      "overflow-y-auto",
      "duration-fast",
      "data-[state=open]:animate-in data-[state=closed]:animate-out",
      "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0",
      "data-[state=open]:zoom-in-98 data-[state=closed]:zoom-out-98",
      "data-[placement=bottom]:slide-in-from-top-2 data-[state=closed]:data-[placement=bottom]:slide-out-to-top-2",
      "data-[placement=left]:slide-in-from-end-2 data-[state=closed]:data-[placement=left]:slide-out-to-end-2",
      "data-[placement=right]:slide-in-from-start-2 data-[state=closed]:data-[placement=right]:slide-out-to-start-2",
      "data-[placement=top]:slide-in-from-bottom-2 data-[state=closed]:data-[placement=top]:slide-out-to-bottom-2",
      "motion-reduce:animate-none!",
    ],
    indicator: ["ms-auto rtl:me-auto", "text-muted-foreground"],
    itemGroup: [],
    itemGroupLabel: [
      "px-2 py-1.5",
      "text-muted-foreground text-sm font-medium",
      "pointer-events-none",
    ],
    positioner: "outline-hidden",
    quickItem: ["flex-col gap-1", "[&_svg:not([class*='size-'])]:size-4.5"],
    radioItemGroup: [],
    separator: ["bg-border my-1 h-px"],
    shortcut: [
      "ms-auto rtl:me-auto",
      "text-muted-foreground text-xs tracking-widest",
      "group-data-highlighted/dropdown-menu-item:group-data-[variant=destructive]/dropdown-menu-item:text-destructive",
    ],
    trigger: [],
  },
});

const dropdownMenuItemSlot = [
  "group/dropdown-menu-item",
  "relative",
  "w-full",
  "px-2.5 py-1.5",
  "flex items-center gap-2",
  "text-sm select-none",
  "rounded-xl",
  "outline-hidden",
  "data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
  "data-disabled:pointer-events-none data-disabled:opacity-64",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
];

const dropdownMenuItemHighlight = [
  "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
];

const dropdownMenuItemDestructive = [
  "text-destructive",
  "data-highlighted:bg-destructive/10",
  "**:[svg]:text-destructive!",
];

export const dropdownMenuItemRecipe = tv({
  defaultVariants: {
    /** Inset layout. */
    inset: false,
    /** Visual emphasis. */
    variant: "default",
  },
  slots: {
    item: dropdownMenuItemSlot,
    quickItem: dropdownMenuItemSlot,
    checkboxItem: dropdownMenuItemSlot,
    radioItem: dropdownMenuItemSlot,
    triggerItem: dropdownMenuItemSlot,
    itemIndicator: [
      "pointer-events-none absolute inset-s-2 flex size-3.5 items-center justify-center",
    ],
    itemText: ["flex items-center gap-2"],
  },
  variants: {
    inset: {
      true: {
        item: "ps-8",
        quickItem: "ps-8",
        checkboxItem: "ps-8",
        radioItem: "ps-8",
        triggerItem: "ps-8",
      },
    },
    variant: {
      default: {
        item: dropdownMenuItemHighlight,
        quickItem: dropdownMenuItemHighlight,
        checkboxItem: dropdownMenuItemHighlight,
        radioItem: dropdownMenuItemHighlight,
        triggerItem: dropdownMenuItemHighlight,
      },
      destructive: {
        item: dropdownMenuItemDestructive,
        quickItem: dropdownMenuItemDestructive,
        checkboxItem: dropdownMenuItemDestructive,
        radioItem: dropdownMenuItemDestructive,
        triggerItem: dropdownMenuItemDestructive,
      },
    },
  },
});

export type DropdownMenuRecipeFn = typeof dropdownMenuRecipe;
export type DropdownMenuRecipe = ReturnType<DropdownMenuRecipeFn>;
export type DropdownMenuRecipeSlot = keyof DropdownMenuRecipe;

export type DropdownMenuItemRecipeFn = typeof dropdownMenuItemRecipe;
export type DropdownMenuItemVariantProps =
  VariantProps<DropdownMenuItemRecipeFn>;
export type DropdownMenuItemRecipe = ReturnType<DropdownMenuItemRecipeFn>;
export type DropdownMenuItemRecipeSlot = keyof DropdownMenuItemRecipe;

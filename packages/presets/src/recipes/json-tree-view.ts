import { tv } from "tailwind-variants";

export const jsonTreeViewRecipe = tv({
  slots: {
    root: [
      "w-full min-w-0",
      "text-foreground font-mono",
      "**:data-[json-tree-view-branch-content]:relative",
      "**:data-[json-tree-view-branch-indent-guide]:bg-border **:data-[json-tree-view-branch-indent-guide]:absolute **:data-[json-tree-view-branch-indent-guide]:inset-s-[calc((var(--depth)-1)*1rem)] **:data-[json-tree-view-branch-indent-guide]:h-full **:data-[json-tree-view-branch-indent-guide]:w-px",
      "**:data-[json-tree-view-branch-control]:flex **:data-[json-tree-view-branch-control]:max-w-full **:data-[json-tree-view-branch-control]:min-w-0 **:data-[json-tree-view-branch-control]:overflow-hidden **:data-[json-tree-view-branch-control]:ps-[calc((var(--depth)-1)*0.75rem)] **:data-[json-tree-view-branch-control]:select-none",
      "**:data-[json-tree-view-branch-control]:rounded-md **:data-[json-tree-view-branch-control]:px-2",
      "**:data-[json-tree-view-branch-control]:duration-fast **:data-[json-tree-view-branch-control]:transition-colors **:data-[json-tree-view-branch-control]:ease-out",
      "**:data-[json-tree-view-branch-control]:hover:bg-muted",
      "**:data-[json-tree-view-branch-indicator]:me-1 **:data-[json-tree-view-branch-indicator]:inline-flex **:data-[json-tree-view-branch-indicator]:shrink-0 **:data-[json-tree-view-branch-indicator]:origin-center **:data-[json-tree-view-branch-indicator]:items-center **:data-[json-tree-view-branch-indicator]:justify-center [&_[data-json-tree-view-branch-indicator][data-state=open]]:rotate-90",
      "**:data-[json-tree-view-item]:relative **:data-[json-tree-view-item]:flex **:data-[json-tree-view-item]:max-w-full **:data-[json-tree-view-item]:min-w-0 **:data-[json-tree-view-item]:overflow-hidden **:data-[json-tree-view-item]:rounded-md **:data-[json-tree-view-item]:ps-[calc(((var(--depth)-1)*0.75rem)+0.75rem)]",
      "**:data-[json-tree-view-item]:duration-fast **:data-[json-tree-view-item]:transition-colors **:data-[json-tree-view-item]:ease-out",
      "**:data-[json-tree-view-item]:hover:bg-muted",
      "motion-reduce:**:data-[json-tree-view-branch-control]:transition-none! motion-reduce:**:data-[json-tree-view-item]:transition-none!",
      "**:data-[json-tree-view-item-text]:flex **:data-[json-tree-view-item-text]:max-w-full **:data-[json-tree-view-item-text]:min-w-0 **:data-[json-tree-view-item-text]:flex-1 **:data-[json-tree-view-item-text]:items-baseline **:data-[json-tree-view-item-text]:overflow-hidden",
      "**:data-[json-tree-view-branch-text]:flex **:data-[json-tree-view-branch-text]:max-w-full **:data-[json-tree-view-branch-text]:min-w-0 **:data-[json-tree-view-branch-text]:flex-1 **:data-[json-tree-view-branch-text]:items-baseline **:data-[json-tree-view-branch-text]:overflow-hidden",
      "[&_[data-json-tree-view-item-text]>[data-kind=key]]:max-w-2/5 [&_[data-json-tree-view-item-text]>[data-kind=key]]:min-w-0 [&_[data-json-tree-view-item-text]>[data-kind=key]]:shrink [&_[data-json-tree-view-item-text]>[data-kind=key]]:truncate",
      "[&_[data-json-tree-view-item-text]>[data-kind=colon]]:shrink-0",
      "[&_[data-json-tree-view-item-text]>[data-kind=preview]]:min-w-0 [&_[data-json-tree-view-item-text]>[data-kind=preview]]:flex-1 [&_[data-json-tree-view-item-text]>[data-kind=preview]]:truncate",
      "[&_[data-json-tree-view-branch-text]>[data-kind=key]]:max-w-2/5 [&_[data-json-tree-view-branch-text]>[data-kind=key]]:min-w-0 [&_[data-json-tree-view-branch-text]>[data-kind=key]]:shrink [&_[data-json-tree-view-branch-text]>[data-kind=key]]:truncate",
      "[&_[data-json-tree-view-branch-text]>[data-kind=colon]]:shrink-0",
      "[&_[data-json-tree-view-branch-text]>[data-kind=preview]]:min-w-0 [&_[data-json-tree-view-branch-text]>[data-kind=preview]]:flex-1 [&_[data-json-tree-view-branch-text]>[data-kind=preview]]:truncate",
    ],
    tree: [
      "flex w-full min-w-0 flex-col **:gap-1",
      "text-muted-foreground text-xs leading-7",
      "[&_svg]:size-4",
      "**:data-[type=string]:text-success",
      "**:data-[type=number]:text-info",
      "**:data-[type=boolean]:text-warning **:data-[type=boolean]:font-semibold",
      "**:data-[type=null]:text-muted-foreground **:data-[type=null]:font-semibold **:data-[type=null]:italic",
      "**:data-[kind=key]:text-foreground **:data-[kind=key]:font-medium",
      "**:data-[kind=colon]:text-muted-foreground **:data-[kind=colon]:mx-1",
    ],
  },
});

export type JsonTreeViewRecipeFn = typeof jsonTreeViewRecipe;
export type JsonTreeViewRecipe = ReturnType<JsonTreeViewRecipeFn>;
export type JsonTreeViewRecipeSlot = keyof JsonTreeViewRecipe;

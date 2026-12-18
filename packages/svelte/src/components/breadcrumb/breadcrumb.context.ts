import { breadcrumbItemRecipe, breadcrumbRecipe } from "@pisagor/recipes";
import { createSlotContext } from "../../internal";

export const {
  Context,
  Context: BreadcrumbStylesContext,
  useStyles: useBreadcrumb,
  withContext: withBreadcrumbContext,
  withProvider: withBreadcrumbProvider,
} = createSlotContext({
  name: "Breadcrumb",
  recipe: breadcrumbRecipe,
});

export const {
  Context: BreadcrumbItemStylesContext,
  useStyles: useBreadcrumbItem,
  withContext: withBreadcrumbItemContext,
  withProvider: withBreadcrumbItemProvider,
} = createSlotContext({
  name: "BreadcrumbItem",
  recipe: breadcrumbItemRecipe,
});

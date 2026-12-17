import { createContext, createElement, use } from "react";
import type { ComponentProps, ElementType, FunctionComponent } from "react";
import type { ClassValue, VariantProps } from "tailwind-variants";
import { useFormControlSurface } from "../components/surface/use-form-control-surface";

type SlotClassProps = {
  className?: ClassValue;
};

type SlotFn = (slotProps?: SlotClassProps) => string;

export type SlotRecipeFn = ((
  props?: Record<string, unknown>,
) => Record<string, SlotFn>) & {
  defaultVariants?: Record<string, unknown>;
  variantKeys?: ReadonlyArray<string | number>;
  variants?: Record<string, unknown>;
};

export interface SlotRecipeStyles<
  Slots extends Record<string, SlotFn>,
  Variants,
> {
  slots: Slots;
  variants: Variants;
}

type RecipeVariantProps<R extends SlotRecipeFn> =
  string extends keyof VariantProps<R> ? Record<never, never> : VariantProps<R>;

/**
 * Extra binding options when the 2nd arg is an object. Prefer the string form
 * (`"label"`) when only the slot is needed.
 */
export interface WithSlotOptions<Slot extends string = string> {
  /** Recipe slot key (typed against the recipe). */
  slot: Slot;
  /**
   * DevTools part label / `data-part` override. When omitted: `base` → `Root` /
   * `root`, otherwise PascalCase of `slot`.
   */
  name?: string;
  /** Explicit `data-part` value. When omitted, derived from `name` or `slot`. */
  part?: string;
  /** Overrides `data-scope` on this part (default: recipe context name). */
  dataScope?: string;
  defaultProps?: Record<string, unknown>;
}

/** 2nd arg: typed slot name, or `{ slot, defaultProps?, … }`. */
export type WithSlotArg<Slot extends string> = Slot | WithSlotOptions<Slot>;

export interface CreateSlotContextOptions<
  Name extends string,
  R extends SlotRecipeFn,
> {
  /** PascalCase component name (DevTools prefix; kebab-cased for `data-scope`). */
  name: Name;
  recipe: R;
}

function variantKeysOf(recipe: SlotRecipeFn) {
  return (recipe.variantKeys ?? Object.keys(recipe.variants ?? {})).map(String);
}

function definedOnly(values: Record<string, unknown>) {
  const out: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined) out[key] = value;
  }

  return out;
}

function splitRecipeProps(
  props: Record<string, unknown>,
  recipe: SlotRecipeFn,
) {
  const keys = new Set(variantKeysOf(recipe));
  const variants: Record<string, unknown> = {};
  const rest: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(props)) {
    if (key === "recipe") continue;
    if (keys.has(key)) variants[key] = value;
    else rest[key] = value;
  }

  return { rest, variants: definedOnly(variants) };
}

function toKebabCase(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

/** PascalCase part label from a camelCase slot (`itemControl` → `ItemControl`). */
function partNameFromSlot(slot: string) {
  if (slot === "root") return "Root";
  return slot.charAt(0).toUpperCase() + slot.slice(1);
}

function resolveSlotArg<Slot extends string>(
  arg: WithSlotArg<Slot>,
): {
  slot: Slot;
  options: Omit<WithSlotOptions<Slot>, "slot">;
} {
  if (typeof arg === "string") return { options: {}, slot: arg };
  const { slot, ...options } = arg;
  return { options, slot };
}

/**
 * `data-part` + DevTools name from slot, with optional `name` / `part`
 * overrides. `base` → part `Root`, data-part `root`.
 */
function partMeta(slot: string, nameOverride?: string, partOverride?: string) {
  const partName = nameOverride ?? partNameFromSlot(slot);
  const dataPart =
    partOverride ??
    (nameOverride != null
      ? toKebabCase(nameOverride)
      : slot === "root"
        ? "root"
        : toKebabCase(partName));
  return { dataPart, partName };
}

export function createSlotContext<
  const Name extends string,
  R extends SlotRecipeFn,
>({ name, recipe: defaultRecipe }: CreateSlotContextOptions<Name, R>) {
  type Slots = ReturnType<R>;
  type Variants = RecipeVariantProps<R>;
  type Styles = SlotRecipeStyles<Slots, Variants>;
  type Slot = keyof Slots & string;

  const StylesContext = createContext<Styles | undefined>(undefined);
  const dataScope = toKebabCase(name);
  StylesContext.displayName = `${name}Context`;

  function readStyles() {
    const styles = use(StylesContext);

    if (styles === undefined) {
      throw new Error(`use${name} must be used within ${name}Context.`);
    }

    return styles;
  }

  /** Resolved slot functions from the Root recipe call. */
  function useSlots() {
    return readStyles().slots;
  }

  /** Resolved variant values (after `defaultVariants`). */
  function useVariants() {
    return readStyles().variants;
  }

  function dataIdentity(
    options: Omit<WithSlotOptions<Slot>, "slot">,
    slot: Slot,
  ) {
    const { dataPart } = partMeta(slot, options.name, options.part);
    return {
      "data-part": dataPart,
      "data-scope":
        options.dataScope ?? options.defaultProps?.["data-scope"] ?? dataScope,
    };
  }

  /** Host props minus recipe/variant keys the provider owns. */
  type ProviderProps<C extends ElementType> = Omit<
    ComponentProps<C>,
    "recipe" | keyof Variants
  > &
    Variants & {
      recipe?: R;
    };

  /**
   * Styled root. Props are inferred from `Component`. Prefer the string slot
   * form when only the slot is needed:
   *
   * `withProvider(ArkCheckbox.Root, "root")` `withProvider("div", { slot:
   * "base", defaultProps: {…} })`
   */
  function withProvider<C extends ElementType>(
    Component: C,
    slotOrOptions: WithSlotArg<Slot>,
  ): FunctionComponent<ProviderProps<C>> {
    const { options, slot } = resolveSlotArg(slotOrOptions);
    const { partName } = partMeta(slot, options.name, options.part);

    function ProviderComponent(props: ProviderProps<C>) {
      const recipe = ((props as { recipe?: R }).recipe ?? defaultRecipe) as R;
      const { rest, variants } = splitRecipeProps(
        props as Record<string, unknown>,
        recipe,
      );
      const surfaceFromContext = useFormControlSurface();
      const recipeKeys = new Set(variantKeysOf(recipe));
      const resolved = {
        ...defaultRecipe.defaultVariants,
        ...recipe.defaultVariants,
        ...variants,
      } as Variants & { surfaceVariant?: unknown };

      if (
        recipeKeys.has("surfaceVariant") &&
        resolved.surfaceVariant === undefined
      ) {
        resolved.surfaceVariant = surfaceFromContext;
      }

      const slots = recipe(resolved as never) as Slots;
      const { className, ...dom } = rest as Record<string, unknown> & {
        className?: ClassValue;
      };
      const defaultClassName = options.defaultProps?.className as
        ClassValue | undefined;

      const dataAttrs: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(
        resolved as Record<string, unknown>,
      )) {
        if (value !== undefined) {
          dataAttrs[`data-${toKebabCase(key)}`] = value;
        }
      }

      return createElement(
        StylesContext,
        { value: { slots, variants: resolved } },
        createElement(Component, {
          ...dataAttrs,
          ...options.defaultProps,
          ...dom,
          ...dataIdentity(options, slot),
          className: (slots[slot] as SlotFn)({
            className: [defaultClassName, className],
          }),
        } as ComponentProps<C>),
      );
    }

    ProviderComponent.displayName = `${name}.${partName}`;

    return ProviderComponent;
  }

  /**
   * Styled descendant. Props are inferred from `Component`. Prefer the string
   * slot form when only the slot is needed:
   *
   * `withContext(ArkCheckbox.Control, "control")` `withContext("div", { slot:
   * "header", defaultProps: {…} })`
   */
  function withContext<C extends ElementType>(
    Component: C,
    slotOrOptions: WithSlotArg<Slot>,
  ): FunctionComponent<ComponentProps<C>> {
    const { options, slot } = resolveSlotArg(slotOrOptions);
    const { partName } = partMeta(slot, options.name, options.part);

    function SlotComponent(props: ComponentProps<C>) {
      const slots = useSlots();
      const { className, ...rest } = props as ComponentProps<C> & {
        className?: ClassValue;
      };
      const defaultClassName = options.defaultProps?.className as
        ClassValue | undefined;

      return createElement(Component, {
        ...options.defaultProps,
        ...rest,
        ...dataIdentity(options, slot),
        className: (slots[slot] as SlotFn)({
          className: [defaultClassName, className],
        }),
      } as ComponentProps<C>);
    }

    SlotComponent.displayName = `${name}.${partName}`;

    return SlotComponent;
  }

  return {
    Context: StylesContext,
    useSlots,
    useVariants,
    withContext,
    withProvider,
  };
}

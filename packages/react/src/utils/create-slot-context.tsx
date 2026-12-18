import { createContext, createElement, use } from "react";
import type { ComponentProps, ElementType, FunctionComponent } from "react";
import type { ClassValue, VariantProps } from "tailwind-variants";
import { useFormControlSurface } from "../components/surface/use-form-control-surface";

/**
 * Native tag string hosts get empty-uid `data-{scope}-{part}`. Machine parts
 * omit it.
 */
function isPlainHost(component: ElementType) {
  return typeof component === "string";
}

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

/** Per-slot class overrides carried on the root and applied by slot context. */
export type SlotRecipeClassNames<Slot extends string> = Partial<
  Record<Slot, ClassValue>
>;

export interface SlotRecipeStyles<
  Slots extends Record<string, SlotFn>,
  Variants,
> {
  classNames?: SlotRecipeClassNames<keyof Slots & string>;
  slots: Slots;
  variants: Variants;
}

/**
 * Variant props plus the root `recipe` / `classNames` that `withProvider` owns.
 * Prefer `ComponentProps<typeof Root>` when the provider component is already
 * in scope — this alias is for props declared before that component.
 */
export type SlotRecipeRootProps<R extends SlotRecipeFn> =
  RecipeVariantProps<R> & {
    /** Per-slot class overrides. Merged by `withProvider` / `withContext`. */
    classNames?: SlotRecipeClassNames<keyof ReturnType<R> & string>;
    /**
     * Style recipe override.
     *
     * @defaultValue the recipe passed to `createSlotContext`
     */
    recipe?: R;
  };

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
   * DevTools part label. When omitted: `base` → `Root`, otherwise PascalCase of
   * `slot`. Also supplies the part segment of `data-{scope}-{part}` when `part`
   * is omitted.
   */
  name?: string;
  /**
   * Part segment of `data-{scope}-{part}`. When omitted, derived from `name` or
   * `slot`.
   */
  part?: string;
  /**
   * Scope segment of `data-{scope}-{part}` (default: kebab-case of the recipe
   * context name).
   */
  dataScope?: string;
  defaultProps?: Record<string, unknown>;
}

/** 2nd arg: typed slot name, or `{ slot, defaultProps?, … }`. */
export type WithSlotArg<Slot extends string> = Slot | WithSlotOptions<Slot>;

export interface CreateSlotContextOptions<
  Name extends string,
  R extends SlotRecipeFn,
> {
  /**
   * PascalCase component name (DevTools prefix; kebab-cased scope segment of
   * `data-{scope}-{part}`).
   */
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
    if (key === "recipe" || key === "classNames") continue;
    if (keys.has(key)) variants[key] = value;
    else rest[key] = value;
  }

  return { rest, variants: definedOnly(variants) };
}

/** V1 `data-scope` on `defaultProps` still overrides the scope segment. */
function legacyDataScope(props?: Record<string, unknown>) {
  const value = props?.["data-scope"];
  return typeof value === "string" ? value : undefined;
}

/** Drop the v1 attribute so it is not emitted beside `data-{scope}-{part}`. */
function withoutDataScope(props?: Record<string, unknown>) {
  if (props == null || !("data-scope" in props)) return props;
  const { "data-scope": _dataScope, ...rest } = props;
  return rest;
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
 * Part segment + DevTools name from slot, with optional `name` / `part`
 * overrides. `base` → part `Root`, part segment `root`.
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

  /** Per-slot class overrides from the Root `classNames` prop. */
  function useClassNames() {
    return readStyles().classNames;
  }

  /** Resolved variant values (after `defaultVariants`). */
  function useVariants() {
    return readStyles().variants;
  }

  /**
   * Zag anatomy v2 identity for plain hosts. Empty uid — machine parts carry
   * the real `scope.id` from Zag and must not be overwritten with `""`.
   */
  function dataIdentity(
    options: Omit<WithSlotOptions<Slot>, "slot">,
    slot: Slot,
  ) {
    const { dataPart } = partMeta(slot, options.name, options.part);
    const scope =
      options.dataScope ?? legacyDataScope(options.defaultProps) ?? dataScope;

    return {
      [`data-${scope}-${dataPart}`]: "",
    };
  }

  /** Host props minus recipe, classNames, and variant keys the provider owns. */
  type ProviderProps<C extends ElementType> = Omit<
    ComponentProps<C>,
    "classNames" | "recipe" | keyof Variants
  > &
    Variants & {
      classNames?: SlotRecipeClassNames<Slot>;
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
      const classNames = (props as { classNames?: SlotRecipeClassNames<Slot> })
        .classNames;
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
        { value: { classNames, slots, variants: resolved } },
        createElement(Component, {
          ...dataAttrs,
          ...withoutDataScope(options.defaultProps),
          ...dom,
          ...(isPlainHost(Component) ? dataIdentity(options, slot) : {}),
          className: (slots[slot] as SlotFn)({
            className: [classNames?.[slot], defaultClassName, className],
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
      const styles = readStyles();
      const slots = styles.slots;
      const { className, ...rest } = props as ComponentProps<C> & {
        className?: ClassValue;
      };
      const defaultClassName = options.defaultProps?.className as
        ClassValue | undefined;

      return createElement(Component, {
        ...withoutDataScope(options.defaultProps),
        ...rest,
        ...(isPlainHost(Component) ? dataIdentity(options, slot) : {}),
        className: (slots[slot] as SlotFn)({
          className: [styles.classNames?.[slot], defaultClassName, className],
        }),
      } as ComponentProps<C>);
    }

    SlotComponent.displayName = `${name}.${partName}`;

    return SlotComponent;
  }

  return {
    Context: StylesContext,
    useClassNames,
    useSlots,
    useVariants,
    withContext,
    withProvider,
  };
}

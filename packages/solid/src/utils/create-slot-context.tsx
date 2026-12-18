import { createContext, createMemo, splitProps, useContext } from "solid-js";
import type { Component, JSX, ParentProps, ValidComponent } from "solid-js";
import { Dynamic } from "solid-js/web";
import type { ClassValue, VariantProps } from "tailwind-variants";
import { useFormControlSurface } from "../components/surface/use-form-control-surface";

type SlotClassProps = {
  class?: ClassValue;
};

type SlotFn = (slotProps?: SlotClassProps) => string;

export type SlotRecipeFn = ((
  props?: Record<string, unknown>,
) => Record<string, SlotFn>) & {
  defaultVariants?: Record<string, unknown>;
  variantKeys?: ReadonlyArray<string | number>;
  variants?: Record<string, unknown>;
};

/**
 * Styles exposed through context. Provide getters (memo-backed) and read them
 * inside JSX / tracked scopes (do not destructure) to stay reactive.
 */
export interface SlotRecipeStyles<
  Slots extends Record<string, SlotFn>,
  Variants,
> {
  readonly slots: Slots;
  readonly variants: Variants;
}

type RecipeVariantProps<R extends SlotRecipeFn> =
  string extends keyof VariantProps<R> ? Record<never, never> : VariantProps<R>;

export interface WithSlotRecipeOptions<Slot extends string = string> {
  /**
   * PascalCase part name (`Alert.Title`). Only required field — `slot` and
   * `part` are derived from this when omitted.
   */
  name: string;
  /**
   * Recipe slot. When omitted: `Root` → `base`, otherwise camelCase of `name`
   * (`ClearTrigger` → `clearTrigger`).
   */
  slot?: Slot;
  /**
   * Part segment of `data-{scope}-{part}`. When omitted: `Root` → `root`,
   * otherwise kebab-case of `name` (`ClearTrigger` → `clear-trigger`).
   */
  part?: string;
  defaultProps?: Record<string, unknown>;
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

export interface CreateSlotRecipeContextOptions<
  Name extends string,
  R extends SlotRecipeFn,
> {
  /**
   * PascalCase component name (kebab-cased scope segment of
   * `data-{scope}-{part}`).
   */
  name: Name;
  recipe: R;
}

function isPlainHost(component: ValidComponent) {
  return typeof component === "string";
}

function toKebabCase(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

/** PascalCase part name → recipe slot key (`ClearTrigger` → `clearTrigger`). */
function toCamelCase(value: string) {
  return value.charAt(0).toLowerCase() + value.slice(1);
}

export function createSlotContext<
  const Name extends string,
  R extends SlotRecipeFn,
>({ name, recipe: defaultRecipe }: CreateSlotRecipeContextOptions<Name, R>) {
  type Slots = ReturnType<R>;
  type Variants = RecipeVariantProps<R>;
  type Styles = SlotRecipeStyles<Slots, Variants>;
  type Slot = keyof Slots & string;

  const StylesContext = createContext<Styles>();
  const dataScope = toKebabCase(name);
  const variantKeys = variantKeysOf(defaultRecipe);

  function slotOf(options: WithSlotRecipeOptions<Slot>): Slot {
    return (options.slot ??
      (options.name === "Root" ? "root" : toCamelCase(options.name))) as Slot;
  }

  function partOf(options: WithSlotRecipeOptions<Slot>) {
    return (
      options.part ??
      (options.name === "Root" ? "root" : toKebabCase(options.name))
    );
  }

  /**
   * Zag anatomy v2 identity for plain hosts. Empty uid — machine parts carry
   * the real id.
   */
  function dataIdentity(options: WithSlotRecipeOptions<Slot>) {
    return {
      [`data-${dataScope}-${partOf(options)}`]: "",
    } as Record<string, string>;
  }

  /**
   * Styles context, usable both as a provider (`<Context value={…}>`) and with
   * `useContext(Context)` for optional reads. The value is read once, so pass
   * getters (`{ get slots() { return slots(); }, … }`) to stay reactive.
   */
  const Context = Object.assign(
    (props: ParentProps<{ value: Styles }>): JSX.Element => (
      <StylesContext.Provider value={props.value}>
        {props.children}
      </StylesContext.Provider>
    ),
    StylesContext,
  );

  function useStyles(): Styles {
    const styles = useContext(StylesContext);

    if (styles === undefined) {
      throw new Error(`use${name} must be used within ${name}Context.`);
    }

    return styles;
  }

  /**
   * Styled root: provides styles to descendants and renders `component` with
   * the `slot` class, `data-{scope}-{part}` and variant `data-*`. Pass the full
   * props type as `P` — nothing is inferred from the host (same call shape as
   * React / Vue):
   *
   * `withProvider<AlertRootProps>("div", { name: "Root", slot: "root" })`
   */
  function withProvider<P extends object = Record<never, never>>(
    component: ValidComponent,
    options: WithSlotRecipeOptions<Slot>,
  ): Component<P> {
    const host: ValidComponent = component;
    const slot = slotOf(options);
    const defaultClass = options.defaultProps?.class as ClassValue;

    return (props) => {
      const [local, variantProps, rest] = splitProps(
        props as Record<string, unknown>,
        ["class", "recipe"],
        variantKeys,
      );
      const recipe = () => (local.recipe ?? defaultRecipe) as R;
      const surfaceFromContext = useFormControlSurface();
      const variants = createMemo(() => {
        const resolved = {
          ...defaultRecipe.defaultVariants,
          ...recipe().defaultVariants,
          ...definedOnly(variantProps),
        } as Variants & { surfaceVariant?: unknown };

        if (
          variantKeys.includes("surfaceVariant") &&
          resolved.surfaceVariant === undefined
        ) {
          resolved.surfaceVariant = surfaceFromContext;
        }

        return resolved as Variants;
      });
      const slots = createMemo(() => recipe()(variants() as never) as Slots);

      const dataAttrs: Record<string, unknown> = {};
      for (const key of variantKeys) {
        Object.defineProperty(dataAttrs, `data-${toKebabCase(key)}`, {
          enumerable: true,
          get: () => (variants() as Record<string, unknown>)[key],
        });
      }

      return (
        <StylesContext.Provider
          value={{
            get slots() {
              return slots();
            },
            get variants() {
              return variants();
            },
          }}
        >
          <Dynamic
            component={host}
            {...dataAttrs}
            {...options.defaultProps}
            {...rest}
            {...(isPlainHost(host) ? dataIdentity(options) : {})}
            class={(slots()[slot] as SlotFn)({
              class: [defaultClass, local.class as ClassValue],
            })}
          />
        </StylesContext.Provider>
      );
    };
  }

  /**
   * Styled descendant. Same shape as `withProvider`; `P` is optional:
   *
   * `withContext<AlertTitleProps>("div", { name: "Title" })`
   * `withContext("div", { name: "Title" })`
   */
  function withContext<P extends object = Record<never, never>>(
    component: ValidComponent,
    options: WithSlotRecipeOptions<Slot>,
  ): Component<P> {
    const host: ValidComponent = component;
    const slot = slotOf(options);
    const defaultClass = options.defaultProps?.class as ClassValue;

    return (props): JSX.Element => {
      const styles = useStyles();
      const [local, rest] = splitProps(props as Record<string, unknown>, [
        "class",
      ]);

      return (
        <Dynamic
          component={host}
          {...options.defaultProps}
          {...rest}
          {...(isPlainHost(host) ? dataIdentity(options) : {})}
          class={(styles.slots[slot] as SlotFn)({
            class: [defaultClass, local.class as ClassValue],
          })}
        />
      );
    };
  }

  return {
    Context,
    useStyles,
    withContext,
    withProvider,
  };
}

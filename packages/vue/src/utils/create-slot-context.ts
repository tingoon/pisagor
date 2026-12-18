import type { ClassValue, VariantProps } from "tailwind-variants";
import { computed, defineComponent, h, inject, provide } from "vue";
import type {
  Component,
  ComponentObjectPropsOptions,
  DefineSetupFnComponent,
  InjectionKey,
  Prop,
  Slots,
  VNode,
} from "vue";
import { useFormControlSurface } from "../components/surface/use-form-control-surface";

type SlotClassProps = {
  class?: ClassValue;
};

/**
 * Component-facing `class` prop: Vue accepts any class binding (string, array,
 * object).
 */
type PartClassProps = {
  class?: unknown;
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
 * Styles exposed through provide/inject. Fields are computed-backed getters:
 * read them inside render functions / computed (do not destructure in `setup`)
 * to stay reactive.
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
  /**
   * Renderless host (Ark `Dialog.Root`, `Popover.Root`, …): provide styles but
   * forward only consumer attrs, without the slot class or `data-*`, so Vue
   * does not warn about attrs it cannot inherit on a fragment.
   */
  renderless?: boolean;
}

/** Native tag (`"div"`) or component (Ark part, `ark.div`, …) to render. */
export type SlotHost = string | Component;

export interface CreateSlotRecipeContextOptions<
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

function isPlainHost(component: SlotHost) {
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

/**
 * `true` / `false`-only variants are declared `Boolean` so `<X inset />` works
 * in templates.
 */
function isBooleanVariant(options: unknown) {
  if (typeof options !== "object" || options === null) return false;

  const keys = Object.keys(options);

  return (
    keys.length > 0 && keys.every((key) => key === "true" || key === "false")
  );
}

/** Runtime prop declarations: `class`, `recipe` and every variant key. */
function runtimePropsOf(recipe: SlotRecipeFn, withVariants: boolean) {
  const props: Record<string, Prop<unknown>> = {
    class: { default: undefined },
  };

  if (!withVariants) return props;

  props.recipe = { default: undefined, type: Function };

  for (const key of variantKeysOf(recipe)) {
    props[key] = isBooleanVariant(recipe.variants?.[key])
      ? { default: undefined, type: Boolean }
      : { default: undefined };
  }

  return props;
}

/**
 * Slot-recipe parts expose `name` on the component object (DevTools, Storybook
 * `subcomponents`, which expects component options rather than a bare
 * constructor).
 */
export type SlotRecipePart<Props extends object> =
  DefineSetupFnComponent<Props> & {
    inheritAttrs: boolean;
    name: string;
  };

/** Native tags take children; components take the slots object. */
export function renderSlotHost(
  host: SlotHost,
  props: Record<string, unknown>,
  slots: Slots,
): VNode {
  return typeof host === "string"
    ? h(host, props, slots.default?.())
    : h(host, props, slots);
}

export function createSlotContext<
  const Name extends string,
  R extends SlotRecipeFn,
>({ name, recipe: defaultRecipe }: CreateSlotRecipeContextOptions<Name, R>) {
  type Slots = ReturnType<R>;
  type Variants = RecipeVariantProps<R>;
  type Styles = SlotRecipeStyles<Slots, Variants>;
  type Slot = keyof Slots & string;

  const key: InjectionKey<Styles> = Symbol(`${name}Context`);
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
    };
  }

  function useStyles(): Styles {
    const styles = inject(key, undefined);

    if (styles === undefined) {
      throw new Error(`use${name} must be used within ${name}Context.`);
    }

    return styles;
  }

  /**
   * Optional consumer (React `use(Context)` parity): `undefined` outside a
   * provider so parts can fall back to the default recipe.
   */
  function useOptionalStyles(): Styles | undefined {
    return inject(key, undefined);
  }

  /**
   * Provide styles from `setup` for hand-written roots. Pass getters (`{ get
   * slots() { return slots.value; }, … }`) to stay reactive.
   */
  function provideStyles(styles: Styles) {
    provide(key, styles);
  }

  /**
   * Renderless provider (`h(Context, { value }, slots)`), React `<Context
   * value>` parity.
   */
  const Context = defineComponent<{ value: Styles }>(
    (props, { slots }) => {
      provideStyles({
        get slots() {
          return props.value.slots;
        },
        get variants() {
          return props.value.variants;
        },
      });

      return () => slots.default?.();
    },
    { name: `${name}Context`, props: ["value"] },
  );

  /**
   * Styled root: provides styles to descendants and renders `component` with
   * the `slot` class, `data-{scope}-{part}` and variant `data-*`. Pass the
   * shared root contract as `P` — variants / `recipe` are not inferred from the
   * recipe (same call shape as React / Solid):
   *
   * `withProvider<AlertRootContract>("div", { name: "Root", slot: "root" })`
   */
  function withProvider<P extends object = Record<never, never>>(
    component: SlotHost,
    options: WithSlotRecipeOptions<Slot>,
  ): SlotRecipePart<P & PartClassProps> {
    const partName = `${name}.${options.name}`;

    const slot = slotOf(options);
    const defaultClass = options.defaultProps?.class as ClassValue;
    const runtimeProps = runtimePropsOf(
      defaultRecipe,
      true,
    ) as ComponentObjectPropsOptions<P & PartClassProps>;

    const part = defineComponent<P & PartClassProps>(
      (props, { attrs, slots: children }) => {
        const values = props as Record<string, unknown>;
        const surfaceFromContext = useFormControlSurface();
        const recipe = computed(() => (values.recipe ?? defaultRecipe) as R);
        const variants = computed(() => {
          const own: Record<string, unknown> = {};

          for (const variantKey of variantKeys) {
            own[variantKey] = values[variantKey];
          }

          const resolved = {
            ...defaultRecipe.defaultVariants,
            ...recipe.value.defaultVariants,
            ...definedOnly(own),
          } as Variants & { surfaceVariant?: unknown };

          if (
            variantKeys.includes("surfaceVariant") &&
            resolved.surfaceVariant === undefined
          ) {
            resolved.surfaceVariant = surfaceFromContext;
          }

          return resolved as Variants;
        });
        const slots = computed(
          () => recipe.value(variants.value as never) as Slots,
        );

        provideStyles({
          get slots() {
            return slots.value;
          },
          get variants() {
            return variants.value;
          },
        });

        return () => {
          if (options.renderless) {
            return renderSlotHost(
              component,
              { ...options.defaultProps, ...attrs },
              children,
            );
          }

          const dataAttrs: Record<string, unknown> = {};

          for (const [variantKey, value] of Object.entries(
            variants.value as Record<string, unknown>,
          )) {
            if (value !== undefined) {
              dataAttrs[`data-${toKebabCase(variantKey)}`] = value;
            }
          }

          return renderSlotHost(
            component,
            {
              ...dataAttrs,
              ...options.defaultProps,
              ...attrs,
              ...(isPlainHost(component) ? dataIdentity(options) : {}),
              class: (slots.value[slot] as SlotFn)({
                class: [defaultClass, values.class as ClassValue],
              }),
            },
            children,
          );
        };
      },
      {
        inheritAttrs: false,
        name: partName,
        props: runtimeProps,
      },
    );

    return Object.assign(part, { inheritAttrs: false, name: partName });
  }

  /**
   * Styled descendant. Optional `P` extends the host props (defaults to none):
   *
   * `withContext("div", { name: "Title" })` `withContext<TitleContract>("div",
   * { name: "Title" })`
   */
  function withContext<P extends object = Record<never, never>>(
    component: SlotHost,
    options: WithSlotRecipeOptions<Slot>,
  ): SlotRecipePart<P & PartClassProps> {
    const partName = `${name}.${options.name}`;

    const slot = slotOf(options);
    const defaultClass = options.defaultProps?.class as ClassValue;
    const runtimeProps = runtimePropsOf(
      defaultRecipe,
      false,
    ) as ComponentObjectPropsOptions<P & PartClassProps>;

    const part = defineComponent<P & PartClassProps>(
      (props, { attrs, slots: children }) => {
        const styles = useStyles();
        const values = props as Record<string, unknown>;

        return () =>
          renderSlotHost(
            component,
            {
              ...options.defaultProps,
              ...attrs,
              ...(isPlainHost(component) ? dataIdentity(options) : {}),
              class: (styles.slots[slot] as SlotFn)({
                class: [defaultClass, values.class as ClassValue],
              }),
            },
            children,
          );
      },
      {
        inheritAttrs: false,
        name: partName,
        props: runtimeProps,
      },
    );

    return Object.assign(part, { inheritAttrs: false, name: partName });
  }

  return {
    Context,
    provideStyles,
    useOptionalStyles,
    useStyles,
    withContext,
    withProvider,
  };
}

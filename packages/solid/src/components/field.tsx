import {
  Field as FieldPrimitive,
  Fieldset as FieldsetPrimitive,
} from "@ark-ui/solid";
import type {
  FieldErrorTextProps,
  FieldHelperTextProps,
  FieldLabelProps,
  FieldRootProps as FieldRootPrimitiveProps,
  FieldsetLegendProps,
  FieldsetRootProps,
} from "@ark-ui/solid";
import type { FieldRootContract } from "@pisagor/contracts";
import { fieldRecipe, formControlSeparatorRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { createMemo, Show, splitProps, useContext } from "solid-js";
import { createSlotContext } from "../internal";
import { Separator } from "./separator";
import { useFormControlSurface } from "./surface/use-form-control-surface";

// #region Anatomy
const { Context: FieldStylesContext, withProvider } = createSlotContext({
  name: "Field",
  recipe: fieldRecipe,
});

/** Resolves recipe slots from the nearest Field/Group/Set, or a default recipe. */
export function useFieldSlots(recipe: typeof fieldRecipe = fieldRecipe) {
  const styles = useContext(FieldStylesContext);

  return () => styles?.slots ?? recipe();
}
// #endregion

export type FieldRootProps = FieldRootPrimitiveProps &
  FieldRootContract & {
    recipe?: typeof fieldRecipe;
  };

export type FieldProps = FieldRootProps;

export interface FieldLegendProps extends FieldsetLegendProps {
  variant?: "legend" | "label";
}

export type FieldSetProps = FieldsetRootProps & FieldRootContract;

export type FieldHelperProps = FieldHelperTextProps;
export type FieldErrorProps = FieldErrorTextProps;

export type FieldGroupProps = ComponentProps<"div"> & FieldRootContract;

export type FieldRequiredIndicatorProps = ComponentProps<"span">;
export type FieldSeparatorProps = ComponentProps<"div">;

export const Root: Component<FieldRootProps> = withProvider<FieldRootContract>(
  FieldPrimitive.Root,
  { name: "Root" },
);

function SetElement(props: FieldsetRootProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);
  const slots = useFieldSlots();

  return (
    <FieldsetPrimitive.Root
      {...rest}
      class={slots().set({ class: local.class })}
    />
  );
}

export function Set(props: FieldSetProps): JSX.Element {
  const [local, rest] = splitProps(props, ["recipe"]);
  const slots = createMemo(() => (local.recipe ?? fieldRecipe)());

  return (
    <FieldStylesContext
      value={{
        get slots() {
          return slots();
        },
        variants: {},
      }}
    >
      <SetElement {...rest} />
    </FieldStylesContext>
  );
}

export function Legend(props: FieldLegendProps): JSX.Element {
  const [local, rest] = splitProps(props, ["variant", "class"]);
  const slots = useFieldSlots();

  return (
    <FieldsetPrimitive.Legend
      {...rest}
      class={slots().legend({ class: local.class })}
      data-variant={local.variant ?? "legend"}
    />
  );
}

function GroupElement(props: ComponentProps<"div">): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);
  const slots = useFieldSlots();

  return (
    <div
      {...rest}
      class={slots().group({ class: local.class })}
      data-field-group=""
    />
  );
}

export function Group(props: FieldGroupProps): JSX.Element {
  const [local, rest] = splitProps(props, ["recipe"]);
  const slots = createMemo(() => (local.recipe ?? fieldRecipe)());

  return (
    <FieldStylesContext
      value={{
        get slots() {
          return slots();
        },
        variants: {},
      }}
    >
      <GroupElement {...rest} />
    </FieldStylesContext>
  );
}

export function Content(props: FieldContentProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);
  const slots = useFieldSlots();

  return (
    <div
      {...rest}
      class={slots().content({ class: local.class })}
      data-field-content=""
    />
  );
}

export function Label(props: FieldLabelProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);
  const slots = useFieldSlots();

  return (
    <FieldPrimitive.Label
      {...rest}
      class={slots().label({ class: local.class })}
    />
  );
}

export function RequiredIndicator(
  props: FieldRequiredIndicatorProps,
): JSX.Element {
  const [local, rest] = splitProps(props, ["children", "class"]);
  const slots = useFieldSlots();

  return (
    <FieldPrimitive.RequiredIndicator
      {...rest}
      aria-hidden
      class={slots().requiredIndicator({ class: local.class })}
    >
      {local.children ?? "*"}
    </FieldPrimitive.RequiredIndicator>
  );
}

export function Title(props: FieldTitleProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);
  const slots = useFieldSlots();

  return (
    <div
      {...rest}
      class={slots().title({ class: local.class })}
      data-field-title=""
    />
  );
}

export function Description(props: FieldDescriptionProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);
  const slots = useFieldSlots();

  return (
    <p
      {...rest}
      class={slots().description({ class: local.class })}
      data-field-description=""
    />
  );
}

export function Separator(props: FieldSeparatorProps): JSX.Element {
  const [local, rest] = splitProps(props, ["children", "class"]);
  const slots = useFieldSlots();
  const surfaceVariant = useFormControlSurface();

  return (
    <div
      {...rest}
      class={slots().separator({ class: local.class })}
      data-content={!!local.children}
      data-field-separator=""
    >
      <Separator class={slots().inline()} />
      <Show when={!!local.children}>
        <span
          class={formControlSeparatorRecipe({
            surfaceVariant,
            variant: "primary",
          })}
        >
          {local.children}
        </span>
      </Show>
    </div>
  );
}

export function Helper(props: FieldHelperProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);
  const slots = useFieldSlots();

  return (
    <FieldPrimitive.HelperText
      {...rest}
      class={slots().helper({ class: local.class })}
    />
  );
}

export function Error(props: FieldErrorProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class"]);
  const slots = useFieldSlots();

  return (
    <FieldPrimitive.ErrorText
      {...rest}
      class={slots().error({ class: local.class })}
    />
  );
}

export type { FieldLabelProps } from "@ark-ui/solid";

export const Field = Object.assign(Root, {
  Content,
  Description,
  Error,
  Group,
  Helper,
  Label,
  Legend,
  RequiredIndicator,
  Separator,
  Set,
  Title,
});

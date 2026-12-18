import { Field as ArkField } from "@ark-ui/react/field";
import { Fieldset as ArkFieldset } from "@ark-ui/react/fieldset";
import type { FieldRootContract } from "@pisagor/contracts";
import { fieldRecipe, formControlSeparatorRecipe } from "@pisagor/recipes";
import type { ComponentProps, ComponentPropsWithRef } from "react";
import { use } from "react";
import { createSlotContext } from "../utils";
import { Separator as SeparatorLine } from "./separator";
import { useFormControlSurface } from "./surface/use-form-control-surface";

// #region Anatomy
const { Context: FieldStylesContext, withProvider } = createSlotContext({
  name: "Field",
  recipe: fieldRecipe,
});

/** Resolves recipe slots from the nearest Field/Group/Set, or a default recipe. */
export function useFieldSlots(recipe: typeof fieldRecipe = fieldRecipe) {
  const styles = use(FieldStylesContext);

  return styles?.slots ?? recipe();
}

const Root = withProvider(ArkField.Root, "root");

function Set({
  children,
  recipe = fieldRecipe,
  className,
  ...rest
}: FieldSetProps) {
  const slots = recipe();

  return (
    <FieldStylesContext value={{ slots, variants: {} as never }}>
      <ArkFieldset.Root {...rest} className={slots.set({ className })}>
        {children}
      </ArkFieldset.Root>
    </FieldStylesContext>
  );
}

function Legend({ variant = "legend", className, ...rest }: FieldLegendProps) {
  const slots = useFieldSlots();

  return (
    <ArkFieldset.Legend
      {...rest}
      className={slots.legend({ className })}
      data-variant={variant}
    />
  );
}

function Group({
  children,
  recipe = fieldRecipe,
  className,
  ...rest
}: FieldGroupProps) {
  const slots = recipe();

  return (
    <FieldStylesContext value={{ slots, variants: {} as never }}>
      <div {...rest} className={slots.group({ className })} data-field-group="">
        {children}
      </div>
    </FieldStylesContext>
  );
}

function Content({ className, ...rest }: ComponentPropsWithRef<"div">) {
  const slots = useFieldSlots();

  return (
    <div
      {...rest}
      className={slots.content({ className })}
      data-field-content=""
    />
  );
}

function Label({ className, ...rest }: ArkField.LabelProps) {
  const slots = useFieldSlots();

  return <ArkField.Label {...rest} className={slots.label({ className })} />;
}

function RequiredIndicator({
  children,
  className,
  ...rest
}: ComponentPropsWithRef<"div">) {
  const slots = useFieldSlots();

  return (
    <ArkField.RequiredIndicator
      {...rest}
      aria-hidden
      className={slots.requiredIndicator({ className })}
    >
      {children ?? "*"}
    </ArkField.RequiredIndicator>
  );
}

function Title({ className, ...rest }: ComponentPropsWithRef<"div">) {
  const slots = useFieldSlots();

  return (
    <div {...rest} className={slots.title({ className })} data-field-title="" />
  );
}

function Description({
  className,
  ...rest
}: ComponentProps<typeof ArkField.HelperText>) {
  const slots = useFieldSlots();

  return (
    <ArkField.HelperText
      {...rest}
      className={slots.description({ className })}
      data-field-description=""
    />
  );
}

function Separator({
  children,
  className,
  ...rest
}: ComponentPropsWithRef<"div">) {
  const slots = useFieldSlots();
  const surfaceVariant = useFormControlSurface();

  return (
    <div
      {...rest}
      className={slots.separator({ className })}
      data-content={!!children}
      data-field-separator=""
    >
      <SeparatorLine className={slots.inline()} />

      {!!children && (
        <span
          className={formControlSeparatorRecipe({
            surfaceVariant,
            variant: "primary",
          })}
        >
          {children}
        </span>
      )}
    </div>
  );
}

function Helper({ className, ...rest }: FieldHelperProps) {
  const slots = useFieldSlots();

  return (
    <ArkField.HelperText {...rest} className={slots.helper({ className })} />
  );
}

function Error({ className, ...rest }: FieldErrorProps) {
  const slots = useFieldSlots();

  return (
    <ArkField.ErrorText {...rest} className={slots.error({ className })} />
  );
}
// #endregion

export interface FieldLegendProps extends ArkFieldset.LegendProps {
  /** The variant of the legend. */
  variant?: "legend" | "label";
}

export type FieldSetProps = ArkFieldset.RootProps &
  FieldRootContract & {
    recipe?: typeof fieldRecipe;
  };

export type FieldHelperProps = ArkField.HelperTextProps;

export type FieldErrorProps = ArkField.ErrorTextProps;

export type FieldGroupProps = ComponentPropsWithRef<"div"> & FieldRootContract;

export type FieldProps = ComponentProps<typeof Root>;

export type FieldLabelProps = ComponentProps<typeof Label>;

// #region Display Names
Set.displayName = "Field.Set";
Legend.displayName = "Field.Legend";
Group.displayName = "Field.Group";
Content.displayName = "Field.Content";
Label.displayName = "Field.Label";
RequiredIndicator.displayName = "Field.RequiredIndicator";
Title.displayName = "Field.Title";
Description.displayName = "Field.Description";
Separator.displayName = "Field.Separator";
Helper.displayName = "Field.Helper";
Error.displayName = "Field.Error";

// #endregion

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

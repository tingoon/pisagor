import { Field as ArkField } from "@ark-ui/react/field";
import { Fieldset as ArkFieldset } from "@ark-ui/react/fieldset";
import type {
  FieldErrorTextProps,
  FieldHelperTextProps,
  FieldLabelProps,
  FieldRootProps as FieldRootPrimitiveProps,
} from "@ark-ui/react/field";
import type {
  FieldsetLegendProps,
  FieldsetRootProps,
} from "@ark-ui/react/fieldset";
import type { FieldRootContract } from "@pisagor/contracts";
import { fieldRecipe, formControlSeparatorRecipe } from "@pisagor/recipes";
import type { ComponentProps, ComponentPropsWithRef } from "react";
import { use } from "react";
import { createSlotContext } from "../internal";
import { Separator } from "./separator";
import { useFormControlSurface } from "./surface/use-form-control-surface";

// #region Context
const { Context: FieldStylesContext, withProvider } = createSlotContext({
  name: "Field",
  recipe: fieldRecipe,
});

/** Resolves recipe slots from the nearest Field/Group/Set, or a default recipe. */
export function useFieldSlots(recipe: typeof fieldRecipe = fieldRecipe) {
  const styles = use(FieldStylesContext);

  return styles?.slots ?? recipe();
}
// #endregion

// #region Types
export type FieldRootProps = FieldRootPrimitiveProps & FieldRootContract;

export type FieldProps = FieldRootProps;

export interface FieldLegendProps extends FieldsetLegendProps {
  /** The variant of the legend. */
  variant?: "legend" | "label";
}

export type FieldSetProps = FieldsetRootProps & FieldRootContract;

export type FieldHelperProps = FieldHelperTextProps;

export type FieldErrorProps = FieldErrorTextProps;

export type FieldGroupProps = ComponentPropsWithRef<"div"> & FieldRootContract;

export type FieldContentProps = ComponentPropsWithRef<"div">;

export type FieldRequiredIndicatorProps = ComponentPropsWithRef<"span">;

export type FieldTitleProps = ComponentPropsWithRef<"div">;

export type FieldDescriptionProps = ComponentProps<typeof ArkField.HelperText>;

export type FieldSeparatorProps = ComponentPropsWithRef<"div">;
// #endregion

// #region Anatomy
export const FieldRoot = withProvider(ArkField.Root, "root");

export function FieldSet({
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

export function FieldLegend({
  variant = "legend",
  className,
  ...rest
}: FieldLegendProps) {
  const slots = useFieldSlots();

  return (
    <ArkFieldset.Legend
      {...rest}
      className={slots.legend({ className })}
      data-variant={variant}
    />
  );
}

export function FieldGroup({
  children,
  recipe = fieldRecipe,
  className,
  ...rest
}: FieldGroupProps) {
  const slots = recipe();

  return (
    <FieldStylesContext value={{ slots, variants: {} as never }}>
      <div
        {...rest}
        className={slots.group({ className })}
        data-part="group"
        data-scope="field"
      >
        {children}
      </div>
    </FieldStylesContext>
  );
}

export function FieldContent({ className, ...rest }: FieldContentProps) {
  const slots = useFieldSlots();

  return (
    <div
      {...rest}
      className={slots.content({ className })}
      data-part="content"
      data-scope="field"
    />
  );
}

export function FieldLabel({ className, ...rest }: FieldLabelProps) {
  const slots = useFieldSlots();

  return <ArkField.Label {...rest} className={slots.label({ className })} />;
}

export function FieldRequiredIndicator({
  children,
  className,
  ...rest
}: FieldRequiredIndicatorProps) {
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

export function FieldTitle({ className, ...rest }: FieldTitleProps) {
  const slots = useFieldSlots();

  return (
    <div
      {...rest}
      className={slots.title({ className })}
      data-part="title"
      data-scope="field"
    />
  );
}

export function FieldDescription({
  className,
  ...rest
}: FieldDescriptionProps) {
  const slots = useFieldSlots();

  return (
    <ArkField.HelperText
      {...rest}
      className={slots.description({ className })}
      data-part="description"
      data-scope="field"
    />
  );
}

export function FieldSeparator({
  children,
  className,
  ...rest
}: FieldSeparatorProps) {
  const slots = useFieldSlots();
  const surfaceVariant = useFormControlSurface();

  return (
    <div
      {...rest}
      className={slots.separator({ className })}
      data-content={!!children}
      data-part="separator"
      data-scope="field"
    >
      <Separator className={slots.inline()} />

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

export function FieldHelper({ className, ...rest }: FieldHelperProps) {
  const slots = useFieldSlots();

  return (
    <ArkField.HelperText {...rest} className={slots.helper({ className })} />
  );
}

export function FieldError({ className, ...rest }: FieldErrorProps) {
  const slots = useFieldSlots();

  return (
    <ArkField.ErrorText {...rest} className={slots.error({ className })} />
  );
}
// #endregion

// #region Display Names
FieldSet.displayName = "Field.Set";
FieldLegend.displayName = "Field.Legend";
FieldGroup.displayName = "Field.Group";
FieldContent.displayName = "Field.Content";
FieldLabel.displayName = "Field.Label";
FieldRequiredIndicator.displayName = "Field.RequiredIndicator";
FieldTitle.displayName = "Field.Title";
FieldDescription.displayName = "Field.Description";
FieldSeparator.displayName = "Field.Separator";
FieldHelper.displayName = "Field.Helper";
FieldError.displayName = "Field.Error";

// #endregion

export type { FieldLabelProps } from "@ark-ui/react/field";

export const Field = Object.assign(FieldRoot, {
  Content: FieldContent,
  Description: FieldDescription,
  Error: FieldError,
  Group: FieldGroup,
  Helper: FieldHelper,
  Label: FieldLabel,
  Legend: FieldLegend,
  RequiredIndicator: FieldRequiredIndicator,
  Separator: FieldSeparator,
  Set: FieldSet,
  Title: FieldTitle,
});

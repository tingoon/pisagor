import {
  Field as FieldPrimitive,
  Fieldset as FieldsetPrimitive,
  useFieldContext,
} from "@ark-ui/vue";
import type { FieldRootContract } from "@pisagor/contracts";
import { fieldRecipe, formControlSeparatorRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import { computed, defineComponent, h, type PropType } from "vue";
import { type ClassValue, createSlotContext } from "../internal";
import { Separator as SeparatorPrimitive } from "./separator";
import { useFormControlSurface } from "./surface/use-form-control-surface";

// #region Slot recipe context
const {
  provideStyles: provideFieldStyles,
  useOptionalStyles: useOptionalFieldStyles,
  withProvider,
} = createSlotContext({
  name: "Field",
  recipe: fieldRecipe,
});

/**
 * Parts fall back to the default recipe outside `<Field>` (React
 * `useFieldSlots` parity), e.g. `CircularSlider.ValueText` wraps
 * `Field.Label`.
 */
function useFieldStyles(): { readonly slots: ReturnType<typeof fieldRecipe> } {
  const styles = useOptionalFieldStyles();

  return {
    get slots() {
      return styles?.slots ?? fieldRecipe();
    },
  };
}
// #endregion

type FormControlVariant = "primary" | "secondary";

type ArkPart = Parameters<typeof h>[0];

// #region Types
export interface FieldProps extends FieldRootContract {
  class?: unknown;
  orientation?: "horizontal" | "responsive" | "vertical";
  reverse?: boolean;
}

export interface FieldLabelProps {
  asChild?: boolean;
  class?: unknown;
}
// #endregion

// #region Parts
const Root = withProvider<FieldRootContract>(FieldPrimitive.Root, {
  name: "Root",
});

export const Set = defineComponent({
  inheritAttrs: false,
  name: "Set",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    recipe: {
      default: fieldRecipe,
      type: Function as PropType<typeof fieldRecipe>,
    },
  },
  setup(props, { attrs, slots }) {
    const recipeSlots = computed(() => props.recipe());

    provideFieldStyles({
      get slots() {
        return recipeSlots.value;
      },
      variants: {},
    });

    return () => {
      const variantSlots = recipeSlots.value;

      return h(
        FieldsetPrimitive.Root as ArkPart,
        {
          ...attrs,
          class: cn(variantSlots.set(), props.class),
        },
        slots,
      );
    };
  },
});

const Legend = defineComponent({
  inheritAttrs: false,
  name: "Legend",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    variant: {
      default: "legend",
      type: String as PropType<"label" | "legend">,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useFieldStyles();

    return () => {
      const variantSlots = styles.slots;

      return h(
        FieldsetPrimitive.Legend as ArkPart,
        {
          ...attrs,
          class: cn(variantSlots.legend(), props.class),
          "data-variant": props.variant,
        },
        slots,
      );
    };
  },
});

const Group = defineComponent({
  inheritAttrs: false,
  name: "Group",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    recipe: {
      default: fieldRecipe,
      type: Function as PropType<typeof fieldRecipe>,
    },
  },
  setup(props, { attrs, slots }) {
    const recipeSlots = computed(() => props.recipe());

    provideFieldStyles({
      get slots() {
        return recipeSlots.value;
      },
      variants: {},
    });

    return () => {
      const variantSlots = recipeSlots.value;

      return h(
        "div",
        {
          ...attrs,
          class: cn(variantSlots.group(), props.class),
          "data-part": "group",
          "data-scope": "field",
        },
        slots.default?.(),
      );
    };
  },
});

const Content = defineComponent({
  inheritAttrs: false,
  name: "Content",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useFieldStyles();

    return () => {
      const variantSlots = styles.slots;

      return h(
        "div",
        {
          ...attrs,
          class: cn(variantSlots.content(), props.class),
          "data-part": "content",
          "data-scope": "field",
        },
        slots.default?.(),
      );
    };
  },
});

const Label = defineComponent({
  inheritAttrs: false,
  name: "Label",
  props: {
    asChild: Boolean,
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useFieldStyles();
    // Ark's Field.Label requires a field context; outside `<Field>` (e.g. a
    // standalone `CircularSlider.ValueText`) render a plain styled label.
    const field = useFieldContext(undefined);

    return () => {
      const variantSlots = styles.slots;

      return h(
        (field ? FieldPrimitive.Label : "label") as ArkPart,
        {
          ...attrs,
          asChild: props.asChild,
          class: cn(variantSlots.label(), props.class),
        },
        slots,
      );
    };
  },
});

export const RequiredIndicator = defineComponent({
  inheritAttrs: false,
  name: "RequiredIndicator",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useFieldStyles();

    return () => {
      const variantSlots = styles.slots;

      return h(
        FieldPrimitive.RequiredIndicator as ArkPart,
        {
          ...attrs,
          "aria-hidden": true,
          class: cn(variantSlots.requiredIndicator(), props.class),
        },
        () => slots.default?.() ?? "*",
      );
    };
  },
});

const Title = defineComponent({
  inheritAttrs: false,
  name: "Title",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useFieldStyles();

    return () => {
      const variantSlots = styles.slots;

      return h(
        "div",
        {
          ...attrs,
          class: cn(variantSlots.title(), props.class),
          "data-part": "title",
          "data-scope": "field",
        },
        slots.default?.(),
      );
    };
  },
});

const Description = defineComponent({
  inheritAttrs: false,
  name: "Description",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useFieldStyles();

    return () => {
      const variantSlots = styles.slots;

      return h(
        "p",
        {
          ...attrs,
          class: cn(variantSlots.description(), props.class),
          "data-part": "description",
          "data-scope": "field",
        },
        slots.default?.(),
      );
    };
  },
});

const SeparatorPart = defineComponent({
  inheritAttrs: false,
  name: "Separator",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useFieldStyles();

    const surfaceVariant = useFormControlSurface();

    return () => {
      const resolved = {
        surfaceVariant,
        variant: "primary" as FormControlVariant,
      };
      const shellArgs = {
        surfaceVariant: resolved.surfaceVariant,
        variant: resolved.variant,
      };
      const children = slots.default?.();
      const variantSlots = styles.slots;

      return h(
        "div",
        {
          ...attrs,
          class: cn(variantSlots.separator(), props.class),
          "data-content": !!children,
          "data-part": "separator",
          "data-scope": "field",
        },
        [
          h(SeparatorPrimitive as ArkPart, { class: variantSlots.inline() }),
          children
            ? h(
                "span",
                { class: formControlSeparatorRecipe({ ...shellArgs }) },
                children,
              )
            : null,
        ],
      );
    };
  },
});

const Helper = defineComponent({
  inheritAttrs: false,
  name: "Helper",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useFieldStyles();

    return () => {
      const variantSlots = styles.slots;

      return h(
        FieldPrimitive.HelperText as ArkPart,
        {
          ...attrs,
          class: cn(variantSlots.helper(), props.class),
        },
        slots,
      );
    };
  },
});

const Error = defineComponent({
  inheritAttrs: false,
  name: "Error",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const styles = useFieldStyles();

    return () => {
      const variantSlots = styles.slots;

      return h(
        FieldPrimitive.ErrorText as ArkPart,
        {
          ...attrs,
          class: cn(variantSlots.error(), props.class),
        },
        slots,
      );
    };
  },
});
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
  Separator: SeparatorPart,
  Set,
  Title,
});

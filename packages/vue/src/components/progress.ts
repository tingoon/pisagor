import { Progress as ProgressPrimitive } from "@ark-ui/vue";
import type { ProgressContract } from "@pisagor/contracts";
import { fieldRecipe, progressRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Progress",
  recipe: progressRecipe,
});
const Root = withProvider(ProgressPrimitive.Root, { name: "Root" });

const Header = withContext("div", {
  name: "Header",
});

const ValueText = withContext(ProgressPrimitive.ValueText, {
  name: "ValueText",
});

const Track = withContext(ProgressPrimitive.Track, {
  name: "Track",
});

const Range = withContext(ProgressPrimitive.Range, {
  name: "Range",
});
// #endregion

// #region Types
export interface ProgressProps extends ProgressContract {
  class?: unknown;
  /**
   * Initial value when uncontrolled.
   *
   * @defaultValue 0
   */
  defaultValue?: number;
  indeterminate?: boolean;
  isValueVisible?: boolean;
  label?: string;
  orientation?: "horizontal" | "vertical";
  rangeProps?: Record<string, unknown>;
  trackProps?: Record<string, unknown>;
  value?: number;
  valueProps?: Record<string, unknown>;
}
// #endregion

// #region Closed
export const Progress = defineComponent({
  inheritAttrs: false,
  name: "Progress",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    classNames: {
      default: undefined,
      type: Object as PropType<ProgressProps["classNames"]>,
    },
    defaultValue: { default: 0, type: Number },
    indeterminate: { default: false, type: Boolean },
    isValueVisible: { default: undefined, type: Boolean },
    label: { default: undefined, type: String },
    orientation: {
      default: "horizontal",
      type: String as PropType<ProgressProps["orientation"]>,
    },
    rangeProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
    trackProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
    value: { default: undefined, type: Number },
    valueProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const showHeader = props.label || props.isValueVisible;

      return h(
        Root,
        {
          ...attrs,
          class: props.class,
          defaultValue: props.defaultValue,
          modelValue: props.indeterminate ? null : props.value,
          orientation: props.orientation,
        },
        () => {
          const children: VNodeChild[] = [];

          if (showHeader) {
            children.push(
              h(Header, { class: props.classNames?.header }, () => [
                props.label
                  ? h("label", { class: fieldRecipe().label() }, props.label)
                  : null,
                props.isValueVisible
                  ? h(ValueText, {
                      ...props.valueProps,
                      class: props.classNames?.valueText,
                    })
                  : null,
              ]),
            );
          }

          children.push(slots.default?.());
          children.push(
            h(
              Track,
              { ...props.trackProps, class: props.classNames?.track },
              () =>
                h(Range, {
                  ...props.rangeProps,
                  class: props.classNames?.range,
                }),
            ),
          );

          return children;
        },
      );
    };
  },
});
// #endregion

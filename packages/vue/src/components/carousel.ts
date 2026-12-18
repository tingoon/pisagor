import { Carousel as CarouselPrimitive, useCarouselContext } from "@ark-ui/vue";
import { PhCaretLeft, PhCaretRight } from "@phosphor-icons/vue";
import type {
  CarouselPresetItem as BaseCarouselPresetItem,
  CarouselContract,
} from "@pisagor/contracts";
import { carouselRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Carousel",
  recipe: carouselRecipe,
});
// #endregion

// #region Types
export interface CarouselPresetItem extends Omit<
  BaseCarouselPresetItem,
  "content"
> {
  content: VNodeChild;
  key?: string;
}

type ArkPart = Parameters<typeof h>[0];
const RootBase = withProvider(CarouselPrimitive.Root, { name: "Root" });

const Root = defineComponent({
  inheritAttrs: false,
  name: "Carousel.Root",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    slideCount: { required: true, type: Number },
    spacing: { default: "calc(var(--spacing) * 4)", type: String },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        RootBase,
        {
          ...attrs,
          class: props.class,
          slideCount: props.slideCount,
          spacing: props.spacing,
        },
        slots,
      );
  },
});

const Control = withContext(CarouselPrimitive.Control, {
  name: "Control",
});

const PrevTriggerBase = withContext(CarouselPrimitive.PrevTrigger, {
  name: "PrevTrigger",
});

/**
 * Previous trigger with a localized default `aria-label`; pass your button /
 * icon.
 */
export const PrevTrigger = defineComponent({
  inheritAttrs: false,
  name: "Carousel.PrevTrigger",
  setup(_, { attrs, slots }) {
    const { m } = useLocale();

    return () =>
      h(
        PrevTriggerBase,
        { "aria-label": m("carousel.previous"), ...attrs },
        slots,
      );
  },
});

const NextTriggerBase = withContext(CarouselPrimitive.NextTrigger, {
  name: "NextTrigger",
});

/** Next trigger with a localized default `aria-label`; pass your button / icon. */
export const NextTrigger = defineComponent({
  inheritAttrs: false,
  name: "Carousel.NextTrigger",
  setup(_, { attrs, slots }) {
    const { m } = useLocale();

    return () =>
      h(NextTriggerBase, { "aria-label": m("carousel.next"), ...attrs }, slots);
  },
});

const AutoplayTriggerBase = withContext(CarouselPrimitive.AutoplayTrigger, {
  name: "AutoplayTrigger",
});

/** Autoplay trigger with a localized play / pause `aria-label`. */
export const AutoplayTrigger = defineComponent({
  inheritAttrs: false,
  name: "Carousel.AutoplayTrigger",
  setup(_, { attrs, slots }) {
    const { m } = useLocale();
    const carousel = useCarouselContext();

    return () =>
      h(
        AutoplayTriggerBase,
        {
          "aria-label": m(
            carousel.value.isPlaying ? "carousel.pause" : "carousel.play",
          ),
          ...attrs,
        },
        slots,
      );
  },
});

/** Shows the default slot while playing and `#fallback` while paused. */
export const AutoplayIndicator = withContext(
  CarouselPrimitive.AutoplayIndicator,
  { name: "AutoplayIndicator" },
);

export const ProgressText = withContext(CarouselPrimitive.ProgressText, {
  name: "ProgressText",
});

export const IndicatorGroup = withContext(CarouselPrimitive.IndicatorGroup, {
  name: "IndicatorGroup",
});

const Indicator = withContext(CarouselPrimitive.Indicator, {
  name: "Indicator",
});

export const ItemGroup = withContext(CarouselPrimitive.ItemGroup, {
  name: "ItemGroup",
});

const Item = withContext(CarouselPrimitive.Item, {
  name: "Item",
});
// #endregion

// #region Shorthand
const navButtonProps = {
  clickEffect: false,
  pill: true,
  size: "icon-md",
  variant: "outline",
} as const;

export interface CarouselProps extends CarouselContract {
  class?: unknown;
  slides?: CarouselPresetItem[];
  spacing?: string;
}

export const CarouselShorthand = defineComponent({
  inheritAttrs: false,
  name: "Carousel",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    slides: {
      default: () => [],
      type: Array as PropType<CarouselPresetItem[]>,
    },
    spacing: { default: "calc(var(--spacing) * 4)", type: String },
  },
  setup(props, { attrs }) {
    return () =>
      h(
        Root,
        {
          ...attrs,
          class: props.class,
          slideCount: props.slides?.length ?? 0,
          spacing: props.spacing,
        },
        () => [
          h(Control, null, () => [
            h(PrevTrigger, { asChild: true }, () =>
              h(Button as ArkPart, navButtonProps, () =>
                h(PhCaretLeft, { "aria-hidden": true }),
              ),
            ),
            h(NextTrigger, { asChild: true }, () =>
              h(Button as ArkPart, navButtonProps, () =>
                h(PhCaretRight, { "aria-hidden": true }),
              ),
            ),
          ]),
          h(ItemGroup, null, () =>
            props.slides?.map((slide, index) =>
              h(
                Item,
                { index, key: slide.key ?? String(index) },
                () => slide.content,
              ),
            ),
          ),
          h(IndicatorGroup, null, () =>
            props.slides?.map((slide, index) =>
              h(Indicator, { index, key: slide.key ?? String(index) }),
            ),
          ),
        ],
      );
  },
});
// #endregion

export type {
  CarouselAutoplayIndicatorProps,
  CarouselAutoplayTriggerProps,
  CarouselControlProps,
  CarouselIndicatorGroupProps,
  CarouselIndicatorProps,
  CarouselItemGroupProps,
  CarouselItemProps,
  CarouselNextTriggerProps,
  CarouselPrevTriggerProps,
  CarouselProgressTextProps,
} from "@ark-ui/vue";

export const Carousel = Object.assign(CarouselShorthand, {
  AutoplayIndicator,
  AutoplayTrigger,
  Control,
  Indicator,
  IndicatorGroup,
  Item,
  ItemGroup,
  NextTrigger,
  PrevTrigger,
  ProgressText,
  Root,
});

import {
  Carousel as CarouselPrimitive,
  useCarouselContext,
} from "@ark-ui/solid";
import type {
  CarouselAutoplayIndicatorProps,
  CarouselAutoplayTriggerProps,
  CarouselControlProps,
  CarouselIndicatorGroupProps,
  CarouselIndicatorProps,
  CarouselItemGroupProps,
  CarouselItemProps,
  CarouselNextTriggerProps,
  CarouselPrevTriggerProps,
  CarouselRootProps as CarouselRootPrimitiveProps,
} from "@ark-ui/solid";
import type {
  CarouselPresetItem as BaseCarouselPresetItem,
  CarouselContract,
} from "@pisagor/contracts";
import { carouselRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { For, splitProps } from "solid-js";
import { CaretLeftIcon, CaretRightIcon, createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Carousel",
  recipe: carouselRecipe,
});
// #endregion

export type CarouselRootProps = CarouselRootPrimitiveProps & Omit<"slides">;

interface CarouselPresetItem extends Omit<BaseCarouselPresetItem, "content"> {
  content: JSX.Element;
}

const RootBase: Component<CarouselRootProps> = withProvider(
  CarouselPrimitive.Root,
  { name: "Root" },
);

export function Root(props: CarouselRootProps): JSX.Element {
  const [local, rest] = splitProps(props, ["children", "spacing"]);

  return (
    <RootBase {...rest} spacing={local.spacing ?? "calc(var(--spacing) * 4)"}>
      {local.children}
    </RootBase>
  );
}

export const Control: Component<CarouselControlProps> = withContext(
  CarouselPrimitive.Control,
  { name: "Control" },
);

const PrevTriggerBase = withContext<CarouselPrevTriggerProps>(
  CarouselPrimitive.PrevTrigger,
  { name: "PrevTrigger" },
);

/**
 * Previous trigger with a localized default `aria-label`; pass your button /
 * icon.
 */
export function PrevTrigger(props: CarouselPrevTriggerProps): JSX.Element {
  const { m } = useLocale();

  return <PrevTriggerBase aria-label={m("carousel.previous")} {...props} />;
}

const NextTriggerBase = withContext<CarouselNextTriggerProps>(
  CarouselPrimitive.NextTrigger,
  { name: "NextTrigger" },
);

/** Next trigger with a localized default `aria-label`; pass your button / icon. */
export function NextTrigger(props: CarouselNextTriggerProps): JSX.Element {
  const { m } = useLocale();

  return <NextTriggerBase aria-label={m("carousel.next")} {...props} />;
}

const AutoplayTriggerBase = withContext<CarouselAutoplayTriggerProps>(
  CarouselPrimitive.AutoplayTrigger,
  { name: "AutoplayTrigger" },
);

/** Autoplay trigger with a localized play / pause `aria-label`. */
export function AutoplayTrigger(
  props: CarouselAutoplayTriggerProps,
): JSX.Element {
  const { m } = useLocale();
  const carousel = useCarouselContext();

  return (
    <AutoplayTriggerBase
      aria-label={m(carousel().isPlaying ? "carousel.pause" : "carousel.play")}
      {...props}
    />
  );
}

/** Shows `children` while playing and `fallback` while paused. */
export const AutoplayIndicator = withContext<CarouselAutoplayIndicatorProps>(
  CarouselPrimitive.AutoplayIndicator,
  { name: "AutoplayIndicator" },
);

export const ProgressText: Component<
  ComponentProps<typeof CarouselPrimitive.ProgressText>
> = withContext(CarouselPrimitive.ProgressText, { name: "ProgressText" });

export const IndicatorGroup: Component<CarouselIndicatorGroupProps> =
  withContext(CarouselPrimitive.IndicatorGroup, { name: "IndicatorGroup" });

export const Indicator: Component<CarouselIndicatorProps> = withContext(
  CarouselPrimitive.Indicator,
  { name: "Indicator" },
);

export const ItemGroup: Component<CarouselItemGroupProps> = withContext(
  CarouselPrimitive.ItemGroup,
  { name: "ItemGroup" },
);

export const Item: Component<CarouselItemProps> = withContext(
  CarouselPrimitive.Item,
  { name: "Item" },
);

export interface CarouselProps
  extends
    Omit<CarouselRootProps, "children" | "slideCount" | "recipe">,
    CarouselContract {
  slides?: CarouselPresetItem[];
}

export function CarouselShorthand(props: CarouselProps): JSX.Element {
  const [local, rest] = splitProps(props, ["slides"]);
  const slides = () => local.slides ?? [];

  return (
    <Root {...rest} slideCount={slides().length}>
      <Control>
        <PrevTrigger
          asChild={(triggerProps) => (
            <Button
              {...triggerProps()}
              clickEffect={false}
              pill
              size="icon-md"
              variant="outline"
            >
              <CaretLeftIcon aria-hidden />
            </Button>
          )}
        />
        <NextTrigger
          asChild={(triggerProps) => (
            <Button
              {...triggerProps()}
              clickEffect={false}
              pill
              size="icon-md"
              variant="outline"
            >
              <CaretRightIcon aria-hidden />
            </Button>
          )}
        />
      </Control>
      <ItemGroup>
        <For each={slides()}>
          {(slide, index) => <Item index={index()}>{slide.content}</Item>}
        </For>
      </ItemGroup>
      <IndicatorGroup>
        <For each={slides()}>{(_, index) => <Indicator index={index()} />}</For>
      </IndicatorGroup>
    </Root>
  );
}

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
} from "@ark-ui/solid";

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

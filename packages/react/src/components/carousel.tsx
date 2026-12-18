import {
  Carousel as ArkCarousel,
  useCarouselContext,
} from "@ark-ui/react/carousel";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import type {
  CarouselPresetItem as BaseCarouselPresetItem,
  CarouselContract,
} from "@pisagor/contracts";
import { carouselRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Carousel",
  recipe: carouselRecipe,
});

const RootBase = withProvider(ArkCarousel.Root, "root");

function Root({
  children,
  spacing = "calc(var(--spacing) * 4)",
  ...rest
}: ComponentProps<typeof RootBase>) {
  return (
    <RootBase {...rest} spacing={spacing}>
      {children}
    </RootBase>
  );
}

const Control = withContext(ArkCarousel.Control, "control");

const PrevTriggerBase = withContext(ArkCarousel.PrevTrigger, "prevTrigger");

/**
 * Previous trigger with a localized default `aria-label`; pass your button /
 * icon.
 */
function PrevTrigger(props: ArkCarousel.PrevTriggerProps) {
  const { m } = useLocale();

  return <PrevTriggerBase aria-label={m("carousel.previous")} {...props} />;
}

const NextTriggerBase = withContext(ArkCarousel.NextTrigger, "nextTrigger");

/** Next trigger with a localized default `aria-label`; pass your button / icon. */
function NextTrigger(props: ArkCarousel.NextTriggerProps) {
  const { m } = useLocale();

  return <NextTriggerBase aria-label={m("carousel.next")} {...props} />;
}

const AutoplayTriggerBase = withContext(
  ArkCarousel.AutoplayTrigger,
  "autoplayTrigger",
);

/** Autoplay trigger with a localized play / pause `aria-label`. */
function AutoplayTrigger(props: ArkCarousel.AutoplayTriggerProps) {
  const { m } = useLocale();
  const carousel = useCarouselContext();

  return (
    <AutoplayTriggerBase
      aria-label={m(carousel.isPlaying ? "carousel.pause" : "carousel.play")}
      {...props}
    />
  );
}

/** Shows `children` while playing and `fallback` while paused. */
const AutoplayIndicator = withContext(
  ArkCarousel.AutoplayIndicator,
  "autoplayIndicator",
);

const ProgressText = withContext(ArkCarousel.ProgressText, "progressText");

const IndicatorGroup = withContext(
  ArkCarousel.IndicatorGroup,
  "indicatorGroup",
);

const Indicator = withContext(ArkCarousel.Indicator, "indicator");

const ItemGroup = withContext(ArkCarousel.ItemGroup, "itemGroup");

const Item = withContext(ArkCarousel.Item, "item");
// #endregion

interface PresetItem extends Omit<BaseCarouselPresetItem, "content"> {
  content: ReactNode;
}

// #region Shorthand
export interface CarouselProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "count" | "classNames">,
    CarouselContract {
  slides?: PresetItem[];
}

function CarouselShorthand({ slides = [], ...rest }: CarouselProps) {
  return (
    <Root {...rest} count={slides.length}>
      <Control>
        <PrevTrigger
          render={
            <Button clickEffect={false} pill size="icon-md" variant="outline">
              <CaretLeftIcon aria-hidden />
            </Button>
          }
        />
        <NextTrigger
          render={
            <Button clickEffect={false} pill size="icon-md" variant="outline">
              <CaretRightIcon aria-hidden />
            </Button>
          }
        />
      </Control>

      <ItemGroup>
        {slides.map((slide, index) => (
          <Item index={index} key={slide.key ?? String(index)}>
            {slide.content}
          </Item>
        ))}
      </ItemGroup>

      <IndicatorGroup>
        {slides.map((slide, index) => (
          <Indicator index={index} key={slide.key ?? String(index)} />
        ))}
      </IndicatorGroup>
    </Root>
  );
}
// #endregion

// #region Display Names
Root.displayName = "Carousel.Root";
PrevTrigger.displayName = "Carousel.PrevTrigger";
NextTrigger.displayName = "Carousel.NextTrigger";
AutoplayTrigger.displayName = "Carousel.AutoplayTrigger";
// #endregion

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

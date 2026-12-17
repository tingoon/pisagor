import {
  Carousel as ArkCarousel,
  useCarouselContext,
} from "@ark-ui/react/carousel";
import type {
  CarouselAutoplayTriggerProps,
  CarouselNextTriggerProps,
  CarouselPrevTriggerProps,
  CarouselRootProps as CarouselRootPrimitiveProps,
} from "@ark-ui/react/carousel";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import type {
  CarouselPresetItem as BaseCarouselPresetItem,
  CarouselRootContract,
  CarouselContract,
} from "@pisagor/contracts";
import { carouselRecipe } from "@pisagor/recipes";
import type { ReactNode } from "react";
import { createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Carousel",
  recipe: carouselRecipe,
});
// #endregion

// #region Types
export type CarouselRootProps = CarouselRootPrimitiveProps &
  Omit<CarouselRootContract, "slides">;

interface CarouselPresetItem extends Omit<BaseCarouselPresetItem, "content"> {
  content: ReactNode;
}

export interface CarouselProps
  extends
    Omit<CarouselRootProps, "children" | "count" | "recipe">,
    CarouselRootContract,
    CarouselContract {
  slides?: CarouselPresetItem[];
}
// #endregion

// #region Anatomy
const CarouselRootBase = withProvider(ArkCarousel.Root, "root");

export function CarouselRoot({
  children,
  spacing = "calc(var(--spacing) * 4)",
  ...rest
}: CarouselRootProps) {
  return (
    <CarouselRootBase {...rest} spacing={spacing}>
      {children}
    </CarouselRootBase>
  );
}

export const CarouselControl = withContext(ArkCarousel.Control, "control");

const CarouselPrevTriggerBase = withContext(
  ArkCarousel.PrevTrigger,
  "prevTrigger",
);

/**
 * Previous trigger with a localized default `aria-label`; pass your button /
 * icon.
 */
export function CarouselPrevTrigger(props: CarouselPrevTriggerProps) {
  const { m } = useLocale();

  return (
    <CarouselPrevTriggerBase aria-label={m("carousel.previous")} {...props} />
  );
}

const CarouselNextTriggerBase = withContext(
  ArkCarousel.NextTrigger,
  "nextTrigger",
);

/** Next trigger with a localized default `aria-label`; pass your button / icon. */
export function CarouselNextTrigger(props: CarouselNextTriggerProps) {
  const { m } = useLocale();

  return <CarouselNextTriggerBase aria-label={m("carousel.next")} {...props} />;
}

const CarouselAutoplayTriggerBase = withContext(
  ArkCarousel.AutoplayTrigger,
  "autoplayTrigger",
);

/** Autoplay trigger with a localized play / pause `aria-label`. */
export function CarouselAutoplayTrigger(props: CarouselAutoplayTriggerProps) {
  const { m } = useLocale();
  const carousel = useCarouselContext();

  return (
    <CarouselAutoplayTriggerBase
      aria-label={m(carousel.isPlaying ? "carousel.pause" : "carousel.play")}
      {...props}
    />
  );
}

/** Shows `children` while playing and `fallback` while paused. */
export const CarouselAutoplayIndicator = withContext(
  ArkCarousel.AutoplayIndicator,
  "autoplayIndicator",
);

export const CarouselProgressText = withContext(
  ArkCarousel.ProgressText,
  "progressText",
);

export const CarouselIndicatorGroup = withContext(
  ArkCarousel.IndicatorGroup,
  "indicatorGroup",
);

export const CarouselIndicator = withContext(
  ArkCarousel.Indicator,
  "indicator",
);

export const CarouselItemGroup = withContext(
  ArkCarousel.ItemGroup,
  "itemGroup",
);

export const CarouselItem = withContext(ArkCarousel.Item, "item");
// #endregion

// #region Shorthand
export function CarouselShorthand({ slides = [], ...rest }: CarouselProps) {
  return (
    <CarouselRoot {...rest} count={slides.length}>
      <CarouselControl>
        <CarouselPrevTrigger
          render={
            <Button clickEffect={false} pill size="icon-md" variant="outline">
              <CaretLeftIcon aria-hidden />
            </Button>
          }
        />
        <CarouselNextTrigger
          render={
            <Button clickEffect={false} pill size="icon-md" variant="outline">
              <CaretRightIcon aria-hidden />
            </Button>
          }
        />
      </CarouselControl>

      <CarouselItemGroup>
        {slides.map((slide, index) => (
          <CarouselItem index={index} key={slide.key ?? String(index)}>
            {slide.content}
          </CarouselItem>
        ))}
      </CarouselItemGroup>

      <CarouselIndicatorGroup>
        {slides.map((slide, index) => (
          <CarouselIndicator index={index} key={slide.key ?? String(index)} />
        ))}
      </CarouselIndicatorGroup>
    </CarouselRoot>
  );
}
// #endregion

// #region Display Names
CarouselRoot.displayName = "Carousel.Root";
CarouselPrevTrigger.displayName = "Carousel.PrevTrigger";
CarouselNextTrigger.displayName = "Carousel.NextTrigger";
CarouselAutoplayTrigger.displayName = "Carousel.AutoplayTrigger";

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
} from "@ark-ui/react/carousel";

export const Carousel = Object.assign(CarouselShorthand, {
  AutoplayIndicator: CarouselAutoplayIndicator,
  AutoplayTrigger: CarouselAutoplayTrigger,
  Control: CarouselControl,
  Indicator: CarouselIndicator,
  IndicatorGroup: CarouselIndicatorGroup,
  Item: CarouselItem,
  ItemGroup: CarouselItemGroup,
  NextTrigger: CarouselNextTrigger,
  PrevTrigger: CarouselPrevTrigger,
  ProgressText: CarouselProgressText,
  Root: CarouselRoot,
});

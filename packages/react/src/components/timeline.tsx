import type {
  TimelineContract,
  TimelinePresetItem as BaseTimelinePresetItem,
  TimelineRootContract,
} from "@pisagor/contracts";
import { timelineItemRecipe, timelineRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Timeline",
  recipe: timelineItemRecipe,
});

function Root({
  orientation = "vertical",
  recipe = timelineRecipe,
  className,
  ...rest
}: ComponentProps<"ol"> & TimelineRootContract) {
  return (
    <ol
      {...rest}
      className={recipe({ className, orientation })}
      data-orientation={orientation}
      data-timeline-root=""
    />
  );
}

const Item = withProvider("li", {
  slot: "item",
  name: "Item",
});

const Indicator = withContext("div", "indicator");

const Separator = withContext("div", {
  slot: "separator",
  defaultProps: {
    "aria-hidden": "true",
  },
});

const Content = withContext("div", "content");

const Title = withContext("div", "title");

const Description = withContext("div", "description");
// #endregion

export interface PresetItem extends Omit<
  BaseTimelinePresetItem,
  "title" | "description" | "indicator"
> {
  title: ReactNode;
  description?: ReactNode;
  indicator?: ReactNode;
}

// #region Shorthand
export interface TimelineProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "classNames">,
    TimelineContract {
  items?: PresetItem[];

  /**
   * Style recipe override.
   *
   * @defaultValue timelineRecipe
   */
  recipe?: typeof timelineRecipe;
}

function TimelineShorthand({ items = [], ...rest }: TimelineProps) {
  return (
    <Root {...rest}>
      {items.map((item, index) => {
        const key =
          item.id ??
          (typeof item.title === "string" || typeof item.title === "number"
            ? String(item.title)
            : `timeline-item-${index}`);

        return (
          <Item key={key}>
            <Separator />

            <Indicator>{item.indicator}</Indicator>

            <Content>
              <Title>{item.title}</Title>

              {item.description ? (
                <Description>{item.description}</Description>
              ) : null}
            </Content>
          </Item>
        );
      })}
    </Root>
  );
}

Root.displayName = "Timeline.Root";
// #endregion

export const Timeline = Object.assign(TimelineShorthand, {
  Content,
  Description,
  Indicator,
  Item,
  Root,
  Separator,
  Title,
});

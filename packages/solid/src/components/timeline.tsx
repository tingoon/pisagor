import type {
  TimelinePresetItem as BaseTimelinePresetItem,
  TimelineRootContract,
  TimelineContract,
} from "@pisagor/contracts";
import { timelineItemRecipe, timelineRecipe } from "@pisagor/recipes";
import type { ComponentProps, JSX } from "solid-js";
import { For, Show, splitProps } from "solid-js";
import { createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Timeline",
  recipe: timelineItemRecipe,
});
// #endregion

// #region Types
export type TimelineDescriptionProps = ComponentProps<"div">;
export type TimelineTitleProps = ComponentProps<"div">;
export type TimelineContentProps = ComponentProps<"div">;
export type TimelineRootProps = ComponentProps<"ol"> &
  Omit<TimelineRootContract, "items"> & {
    recipe?: typeof timelineRecipe;
  };

export type TimelineItemProps = ComponentProps<"li">;

export type TimelineIndicatorProps = ComponentProps<"div">;
export type TimelineSeparatorProps = ComponentProps<"div">;

export interface TimelinePresetItem extends Omit<
  BaseTimelinePresetItem,
  "title" | "description" | "indicator"
> {
  title: JSX.Element;
  description?: JSX.Element;
  indicator?: JSX.Element;
}
function Root(props: TimelineRootProps): JSX.Element {
  const [local, rest] = splitProps(props, ["orientation", "recipe", "class"]);
  const orientation = () => local.orientation ?? "vertical";

  return (
    <ol
      {...rest}
      class={(local.recipe ?? timelineRecipe)({
        class: local.class,
        orientation: orientation(),
      })}
      data-orientation={orientation()}
      data-timeline-root=""
    />
  );
}

const Item = withProvider<TimelineItemProps>("li", {
  name: "Item",
  slot: "item",
});

const Indicator = withContext<TimelineIndicatorProps>("div", {
  name: "Indicator",
});

const Separator = withContext<TimelineSeparatorProps>("div", {
  defaultProps: { "aria-hidden": "true" },
  name: "Separator",
});

const Content = withContext<TimelineContentProps>("div", {
  name: "Content",
});

const Title = withContext<TimelineTitleProps>("div", {
  name: "Title",
});

const Description = withContext<TimelineDescriptionProps>("div", {
  name: "Description",
});
// #endregion

// #region Shorthand
export interface TimelineProps
  extends
    Omit<TimelineRootProps, "children" | "recipe">,
    Omit<TimelineRootContract, "items">,
    TimelineContract {
  items?: TimelinePresetItem[];
}

function TimelineShorthand(props: TimelineProps): JSX.Element {
  const [local, rest] = splitProps(props, ["items"]);

  return (
    <Root {...rest}>
      <For each={local.items ?? []}>
        {(item) => (
          <Item>
            <Separator />
            <Indicator>{item.indicator}</Indicator>
            <Content>
              <Title>{item.title}</Title>
              <Show when={item.description}>
                <Description>{item.description}</Description>
              </Show>
            </Content>
          </Item>
        )}
      </For>
    </Root>
  );
}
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

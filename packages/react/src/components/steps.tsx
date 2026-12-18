import { Steps as ArkSteps } from "@ark-ui/react/steps";
import {
  CaretLeftIcon,
  CaretRightIcon,
  CheckIcon,
} from "@phosphor-icons/react";
import type { StepsPresetItem as BaseStepsPresetItem } from "@pisagor/contracts";
import { stepsItemRecipe, stepsRecipe } from "@pisagor/recipes";
import type { ComponentProps, ComponentPropsWithRef, ReactNode } from "react";
import { createSlotContext } from "../utils";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Anatomy
const {
  useClassNames: useStepsClassNames,
  useSlots: useStepsStyles,
  withContext: withStepsContext,
  withProvider: withStepsProvider,
} = createSlotContext({
  name: "Steps",
  recipe: stepsRecipe,
});

const {
  useSlots,
  withContext: withStepsItemContext,
  withProvider: withStepsItemProvider,
} = createSlotContext({
  name: "Steps",
  recipe: stepsItemRecipe,
});

const Root = withStepsProvider(ArkSteps.Root, "root");

const List = withStepsContext(ArkSteps.List, "list");

const Item = withStepsItemProvider(ArkSteps.Item, {
  slot: "item",
  name: "Item",
});

const Trigger = withStepsItemContext(ArkSteps.Trigger, "trigger");

const Indicator = withStepsItemContext(ArkSteps.Indicator, "indicator");

/** Shorthand indicator: shows its children until complete, then a check. */
function ShorthandIndicator({ children }: { children: ReactNode }) {
  const slots = useSlots();

  return (
    <Indicator>
      <span className={slots.label()}>{children}</span>
      <CheckIcon className={slots.check()} />
    </Indicator>
  );
}

const Separator = withStepsItemContext(ArkSteps.Separator, "separator");

const Title = withStepsItemContext("span", "title");

const Description = withStepsItemContext("span", "description");

const Content = withStepsContext(ArkSteps.Content, "content");

const CompletedContent = withStepsContext(
  ArkSteps.CompletedContent,
  "completedContent",
);

const PrevTrigger = withStepsContext(ArkSteps.PrevTrigger, "prevTrigger");

const NextTrigger = withStepsContext(ArkSteps.NextTrigger, "nextTrigger");
// #endregion

export type StepsItemProps = ArkSteps.ItemProps;

interface PresetItem extends Omit<
  BaseStepsPresetItem,
  "content" | "description" | "title"
> {
  title?: ReactNode;
  description?: ReactNode;
  content?: ReactNode;
  icon?: ReactNode;
}

// #region Shorthand
/** Stacks the title and description inside the trigger. */
function ShorthandText({ children }: { children: ReactNode }) {
  const slots = useSlots();

  return <div className={slots.text()}>{children}</div>;
}

function ShorthandControl() {
  const { m } = useLocale();
  const classNames = useStepsClassNames();
  const slots = useStepsStyles();

  return (
    <div className={slots.control({ className: classNames?.control })}>
      <NextTrigger
        render={
          <Button>
            {m("steps.next")}
            <CaretRightIcon />
          </Button>
        }
      />
      <PrevTrigger
        render={
          <Button variant="outline">
            <CaretLeftIcon />
            {m("steps.previous")}
          </Button>
        }
      />
    </div>
  );
}

export interface StepsProps extends Omit<
  ComponentProps<typeof Root>,
  "children" | "count"
> {
  /** Steps to render; `count` is derived from the list length. */
  items: PresetItem[];
  /** Content shown once every step is complete. */
  completedContent?: ReactNode;
  /**
   * Whether to render the back / next buttons.
   *
   * @defaultValue true
   */
  showControls?: boolean;
}

function StepsShorthand({
  completedContent,
  items,
  showControls = true,
  ...rest
}: StepsProps) {
  return (
    <Root {...rest} count={items.length}>
      <List>
        {items.map((item, index) => (
          <Item index={index} key={item.value ?? index}>
            <Trigger>
              <ShorthandIndicator>{item.icon ?? index + 1}</ShorthandIndicator>

              {(item.title !== undefined || item.description !== undefined) && (
                <ShorthandText>
                  {item.title !== undefined && <Title>{item.title}</Title>}
                  {item.description !== undefined && (
                    <Description>{item.description}</Description>
                  )}
                </ShorthandText>
              )}
            </Trigger>
            <Separator />
          </Item>
        ))}
      </List>

      {items.map((item, index) =>
        item.content === undefined ? null : (
          <Content index={index} key={item.value ?? index}>
            {item.content}
          </Content>
        ),
      )}

      {completedContent !== undefined && (
        <CompletedContent>{completedContent}</CompletedContent>
      )}

      {showControls && <ShorthandControl />}
    </Root>
  );
}
// #endregion

export const Steps = Object.assign(StepsShorthand, {
  CompletedContent,
  Content,
  Description,
  Indicator,
  Item,
  List,
  NextTrigger,
  PrevTrigger,
  Root,
  Separator,
  Title,
  Trigger,
});

import { Steps as ArkSteps } from "@ark-ui/react/steps";
import type {
  StepsItemProps as StepsItemPrimitiveProps,
  StepsRootProps as StepsRootPrimitiveProps,
} from "@ark-ui/react/steps";
import {
  CaretLeftIcon,
  CaretRightIcon,
  CheckIcon,
} from "@phosphor-icons/react";
import type {
  StepsContract,
  StepsItemRootContract,
  StepsPresetItem as BaseStepsPresetItem,
  StepsRootContract,
} from "@pisagor/contracts";
import { stepsItemRecipe, stepsRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { createSlotContext } from "../internal";
import { Button } from "./button";
import { useLocale } from "./provider/context";

// #region Context
const {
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
// #endregion

// #region Types
export type StepsRootProps = StepsRootPrimitiveProps & StepsRootContract;

export type StepsItemProps = StepsItemPrimitiveProps & StepsItemRootContract;

export type StepsTitleProps = ComponentPropsWithRef<"span">;

export type StepsDescriptionProps = ComponentPropsWithRef<"span">;

interface StepsPresetItem extends Omit<
  BaseStepsPresetItem,
  "content" | "description" | "title"
> {
  title?: ReactNode;
  description?: ReactNode;
  content?: ReactNode;
  icon?: ReactNode;
}

export interface StepsProps
  extends Omit<StepsRootProps, "children" | "count">, StepsContract {
  /** Steps to render; `count` is derived from the list length. */
  items: StepsPresetItem[];
  /** Content shown once every step is complete. */
  completedContent?: ReactNode;
  /**
   * Whether to render the back / next buttons.
   *
   * @defaultValue true
   */
  showControls?: boolean;
}
// #endregion

// #region Anatomy
const Root = withStepsProvider(ArkSteps.Root, "root");

const List = withStepsContext(ArkSteps.List, "list");

const Item = withStepsItemProvider(ArkSteps.Item, {
  slot: "root",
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

// #region Shorthand
/** Stacks the title and description inside the trigger. */
function ShorthandText({ children }: { children: ReactNode }) {
  const slots = useSlots();

  return <div className={slots.text()}>{children}</div>;
}

function ShorthandControl({ classNames }: Pick<StepsProps, "classNames">) {
  const { m } = useLocale();
  const slots = useStepsStyles();

  return (
    <div className={slots.control({ className: classNames?.control })}>
      <NextTrigger
        className={classNames?.nextTrigger}
        render={
          <Button>
            {m("steps.next")}
            <CaretRightIcon />
          </Button>
        }
      />
      <PrevTrigger
        className={classNames?.prevTrigger}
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

export function StepsShorthand({
  classNames,
  completedContent,
  items,
  showControls = true,
  ...rest
}: StepsProps) {
  return (
    <Root {...rest} count={items.length}>
      <List className={classNames?.list}>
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
          <Content
            className={classNames?.content}
            index={index}
            key={item.value ?? index}
          >
            {item.content}
          </Content>
        ),
      )}

      {completedContent !== undefined && (
        <CompletedContent className={classNames?.completedContent}>
          {completedContent}
        </CompletedContent>
      )}

      {showControls && <ShorthandControl classNames={classNames} />}
    </Root>
  );
}
// #endregion

export type {
  StepsCompletedContentProps,
  StepsContentProps,
  StepsIndicatorProps,
  StepsListProps,
  StepsNextTriggerProps,
  StepsPrevTriggerProps,
  StepsSeparatorProps,
  StepsTriggerProps,
} from "@ark-ui/react/steps";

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

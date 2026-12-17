import { Collapsible as ArkCollapsible } from "@ark-ui/react/collapsible";
import type { CollapsibleRootProps as CollapsibleRootPrimitiveProps } from "@ark-ui/react/collapsible";
import { CaretDownIcon } from "@phosphor-icons/react";
import type {
  CollapsibleContract,
  CollapsibleRootContract,
} from "@pisagor/contracts";
import { collapsibleRecipe } from "@pisagor/recipes";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Collapsible",
  recipe: collapsibleRecipe,
});
// #endregion

// #region Types
export type CollapsibleRootProps = CollapsibleRootPrimitiveProps &
  CollapsibleRootContract;

export type CollapsibleBodyProps = ComponentPropsWithRef<"div">;

export interface CollapsibleProps
  extends Omit<CollapsibleRootProps, "children">, CollapsibleContract {
  /** Content revealed when open. */
  children?: ReactNode;
  /** Trigger label. */
  trigger?: ReactNode;
  /**
   * Whether to render the caret indicator inside the trigger.
   *
   * @defaultValue true
   */
  showIndicator?: boolean;
}
// #endregion

// #region Anatomy
const RootBase = withProvider(ArkCollapsible.Root, "root");

/** Root; `collapsedHeight` keeps content mounted for partial collapse. */
function Root({
  collapsedHeight,
  lazyMount,
  unmountOnExit,
  ...rest
}: CollapsibleRootProps) {
  const partial = collapsedHeight !== undefined;

  return (
    <RootBase
      {...rest}
      collapsedHeight={collapsedHeight}
      data-partial-collapse={partial ? "" : undefined}
      lazyMount={partial ? false : lazyMount}
      unmountOnExit={partial ? false : unmountOnExit}
    />
  );
}

const Trigger = withContext(ArkCollapsible.Trigger, "trigger");

const Indicator = withContext(ArkCollapsible.Indicator, "indicator");

const Content = withContext(ArkCollapsible.Content, "content");

const Body = withContext("div", "body");
// #endregion

// #region Shorthand
export function CollapsibleShorthand({
  children,
  classNames,
  showIndicator = true,
  trigger,
  ...rest
}: CollapsibleProps) {
  return (
    <Root {...rest}>
      {trigger !== undefined && (
        <Trigger className={classNames?.trigger}>
          {trigger}

          {showIndicator && (
            <Indicator className={classNames?.indicator}>
              <CaretDownIcon />
            </Indicator>
          )}
        </Trigger>
      )}

      <Content className={classNames?.content}>
        <Body className={classNames?.body}>{children}</Body>
      </Content>
    </Root>
  );
}
// #endregion

export type {
  CollapsibleContentProps,
  CollapsibleIndicatorProps,
  CollapsibleTriggerProps,
} from "@ark-ui/react/collapsible";

export const Collapsible = Object.assign(CollapsibleShorthand, {
  Body,
  Content,
  Indicator,
  Root,
  Trigger,
});

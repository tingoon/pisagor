import { Collapsible as ArkCollapsible } from "@ark-ui/react/collapsible";
import { CaretDownIcon } from "@phosphor-icons/react";
import { collapsibleRecipe } from "@pisagor/recipes";
import type {
  ComponentProps,
  ComponentPropsWithRef,
  ReactElement,
  ReactNode,
} from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Collapsible",
  recipe: collapsibleRecipe,
});

const RootBase = withProvider(ArkCollapsible.Root, "root");

/** Root; `collapsedHeight` keeps content mounted for partial collapse. */
function Root({
  collapsedHeight,
  lazyMount,
  unmountOnExit,
  ...rest
}: ComponentProps<typeof RootBase>) {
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
export interface CollapsibleProps extends Omit<
  ComponentProps<typeof Root>,
  "children"
> {
  /** Content revealed when open. */
  children?: ReactNode;
  /** Trigger label. */
  trigger?: ReactElement;
  /**
   * Whether to render the caret indicator inside the trigger.
   *
   * @defaultValue true
   */
  showIndicator?: boolean;
}

function CollapsibleShorthand({
  children,
  showIndicator = true,
  trigger,
  ...rest
}: CollapsibleProps) {
  return (
    <Root {...rest}>
      {trigger !== undefined && (
        <Trigger>
          {trigger}

          {showIndicator && (
            <Indicator>
              <CaretDownIcon />
            </Indicator>
          )}
        </Trigger>
      )}

      <Content>
        <Body>{children}</Body>
      </Content>
    </Root>
  );
}
// #endregion

export const Collapsible = Object.assign(CollapsibleShorthand, {
  Body,
  Content,
  Indicator,
  Root,
  Trigger,
});

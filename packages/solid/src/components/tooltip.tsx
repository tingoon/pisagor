import { Tooltip as TooltipPrimitive } from "@ark-ui/solid";
import type {
  TooltipArrowProps,
  TooltipArrowTipProps,
  TooltipContentProps,
  TooltipPositionerProps,
  TooltipRootProps as TooltipRootPrimitiveProps,
  TooltipTriggerProps,
} from "@ark-ui/solid";
import type { TooltipContract, TooltipRootContract } from "@pisagor/contracts";
import { tooltipRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import { Portal } from "solid-js/web";
import { createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Tooltip",
  recipe: tooltipRecipe,
});
// #endregion
// #region Types
export type TooltipRootProps = TooltipRootPrimitiveProps & TooltipRootContract;

export type TooltipTriggerHandleProps =
  JSX.ButtonHTMLAttributes<HTMLButtonElement>;
export type TooltipTriggerHandle = (
  props: TooltipTriggerHandleProps,
) => JSX.Element;
const Root = withProvider<TooltipRootProps>(TooltipPrimitive.Root, {
  defaultProps: {
    closeDelay: 150,
    openDelay: 400,
    positioning: { placement: "top" },
  },
  name: "Root",
  slot: "root",
});

const Trigger = withContext<TooltipTriggerProps>(TooltipPrimitive.Trigger, {
  name: "Trigger",
});

const Positioner = withContext<TooltipPositionerProps>(
  TooltipPrimitive.Positioner,
  { name: "Positioner" },
);

const Content = withContext<TooltipContentProps>(TooltipPrimitive.Content, {
  name: "Content",
});

const Arrow = withContext<TooltipArrowProps>(TooltipPrimitive.Arrow, {
  name: "Arrow",
});

const ArrowTip = withContext<TooltipArrowTipProps>(TooltipPrimitive.ArrowTip, {
  name: "ArrowTip",
});
// #endregion

// #region Shorthand
export interface TooltipProps
  extends Omit<TooltipRootProps, "children">, TooltipContract {
  children: JSX.Element | TooltipTriggerHandle;
  content: JSX.Element;
  /** Class merged onto the tooltip content element */
  class?: string;
  /**
   * Whether to render the arrow.
   *
   * @defaultValue true
   */
  showArrow?: boolean;
  arrowProps?: Omit<TooltipArrowProps, "children" | "class">;
  contentProps?: Omit<TooltipContentProps, "children" | "class">;
  positionerProps?: Omit<TooltipPositionerProps, "children" | "class">;
  triggerProps?: Omit<TooltipTriggerProps, "asChild" | "children" | "class">;
}

function TooltipShorthand(props: TooltipProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "arrowProps",
    "showArrow",
    "children",
    "content",
    "contentProps",
    "positionerProps",
    "triggerProps",
    "class",
    "classNames",
  ]);

  const isHandle = () => typeof local.children === "function";

  return (
    <Root {...rest}>
      <Show
        fallback={
          <Trigger {...local.triggerProps} class={local.classNames?.trigger}>
            {local.children as JSX.Element}
          </Trigger>
        }
        when={isHandle()}
      >
        <TooltipPrimitive.Context>
          {(api) =>
            (local.children as TooltipTriggerHandle)(api().getTriggerProps())
          }
        </TooltipPrimitive.Context>
      </Show>

      <Portal>
        <Positioner
          {...local.positionerProps}
          class={local.classNames?.positioner}
        >
          <Content
            {...local.contentProps}
            class={cn(local.class, local.classNames?.content)}
          >
            <Show when={local.showArrow ?? true}>
              <Arrow {...local.arrowProps} class={local.classNames?.arrow}>
                <ArrowTip class={local.classNames?.arrowTip} />
              </Arrow>
            </Show>
            {local.content}
          </Content>
        </Positioner>
      </Portal>
    </Root>
  );
}
// #endregion

export const Tooltip = Object.assign(TooltipShorthand, {
  Arrow,
  ArrowTip,
  Content,
  Positioner,
  Root,
  Trigger,
});

export type {
  TooltipArrowProps,
  TooltipArrowTipProps,
  TooltipContentProps,
  TooltipPositionerProps,
  TooltipTriggerProps,
} from "@ark-ui/solid";

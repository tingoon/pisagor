import { Collapsible as CollapsiblePrimitive } from "@ark-ui/vue";
import { PhCaretDown } from "@phosphor-icons/vue";
import { collapsibleRecipe } from "@pisagor/recipes";
import { defineComponent, h, type PropType } from "vue";
import { createSlotContext } from "../utils";
import { contentProp, slotOrProp } from "../internal/shorthand";
import type {
  CollapsibleContract,
  CollapsibleRootContract,
} from "@pisagor/contracts";

// #region Slot recipe context
const { withContext, withProvider } = createSlotContext({
  name: "Collapsible",
  recipe: collapsibleRecipe,
});
// #endregion

type ArkPart = Parameters<typeof h>[0];

// #region Types
export interface CollapsibleRootProps extends CollapsibleRootContract {
  /** Height kept visible while collapsed; keeps content mounted. */
  collapsedHeight?: number | string;
  lazyMount?: boolean;
  unmountOnExit?: boolean;
}
// #endregion

// #region Parts
const RootBase = withProvider(CollapsiblePrimitive.Root, {
  name: "Root",
  slot: "root",
});

/** Root; `collapsedHeight` keeps content mounted for partial collapse. */
const Root = defineComponent({
  inheritAttrs: false,
  name: "Collapsible.Root",
  props: {
    collapsedHeight: {
      default: undefined,
      type: [Number, String] as PropType<number | string>,
    },
    lazyMount: { default: undefined, type: Boolean },
    unmountOnExit: { default: undefined, type: Boolean },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const partial = props.collapsedHeight !== undefined;

      return h(
        RootBase as ArkPart,
        {
          ...attrs,
          collapsedHeight: props.collapsedHeight,
          "data-partial-collapse": partial ? "" : undefined,
          lazyMount: partial ? false : props.lazyMount,
          unmountOnExit: partial ? false : props.unmountOnExit,
        },
        slots,
      );
    };
  },
});

const Trigger = withContext(CollapsiblePrimitive.Trigger, {
  name: "Trigger",
});

const Indicator = withContext(CollapsiblePrimitive.Indicator, {
  name: "Indicator",
});

const Content = withContext(CollapsiblePrimitive.Content, {
  name: "Content",
});

const Body = withContext("div", { name: "Body" });
// #endregion

// #region Shorthand
export interface CollapsibleProps
  extends CollapsibleRootProps, CollapsibleContract {
  /**
   * Whether to render the caret indicator inside the trigger.
   *
   * @defaultValue true
   */
  showIndicator?: boolean;
  /** Trigger content; also available as the `trigger` slot. */
  trigger?: unknown;
}

export const CollapsibleShorthand = defineComponent({
  inheritAttrs: false,
  name: "Collapsible",
  props: {
    classNames: {
      default: undefined,
      type: Object as PropType<CollapsibleProps["classNames"]>,
    },
    showIndicator: { default: true, type: Boolean },
    trigger: contentProp,
  },
  setup(props, { attrs, slots }) {
    return () => {
      const classNames = props.classNames;
      const trigger = slotOrProp(slots.trigger, props.trigger);

      return h(Root as ArkPart, { ...attrs }, () => [
        trigger
          ? h(Trigger, { class: classNames?.trigger }, () => [
              trigger(),
              props.showIndicator
                ? h(Indicator, { class: classNames?.indicator }, () =>
                    h(PhCaretDown),
                  )
                : null,
            ])
          : null,
        h(Content, { class: classNames?.content }, () =>
          h(Body, { class: classNames?.body }, () => slots.default?.()),
        ),
      ]);
    };
  },
});
// #endregion

export const Collapsible = Object.assign(CollapsibleShorthand, {
  Body,
  Content,
  Indicator,
  Root,
  Trigger,
});

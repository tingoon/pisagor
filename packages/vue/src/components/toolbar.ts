import { ark } from "@ark-ui/vue";
import type { ToolbarContract } from "@pisagor/contracts";
import { toolbarRecipe } from "@pisagor/recipes";
import { handleRovingFocusKeyDown } from "@pisagor/utils";
import { defineComponent, h, type PropType, type VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Toolbar",
  recipe: toolbarRecipe,
});
const Root = withProvider("div", {
  name: "Root",
});

const Heading = withContext("div", {
  name: "Heading",
});

const Title = withContext(ark.h2, {
  name: "Title",
});

const Description = withContext("p", {
  name: "Description",
});

const Actions = withContext("div", {
  defaultProps: {
    "aria-orientation": "horizontal",
    onKeydown: handleRovingFocusKeyDown,
    role: "toolbar",
  },
  name: "Actions",
});
// #endregion

// #region Shorthand
export interface ToolbarProps extends ToolbarContract {
  actions?: VNodeChild;
  description?: VNodeChild;
  title?: VNodeChild;
  class?: unknown;
  actionsProps?: Record<string, unknown>;
  descriptionProps?: Record<string, unknown>;
  titleProps?: Record<string, unknown>;
}

export const ToolbarShorthand = defineComponent({
  inheritAttrs: false,
  name: "Toolbar",
  props: {
    actions: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    actionsProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    classNames: {
      default: undefined,
      type: Object as PropType<ToolbarProps["classNames"]>,
    },
    description: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    descriptionProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
    title: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    titleProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
  },
  setup(props, { attrs }) {
    return () => {
      const nodes: VNodeChild[] = [];
      const hasHeading =
        props.title !== undefined || props.description !== undefined;

      if (hasHeading) {
        nodes.push(
          h(Heading, { class: props.classNames?.heading }, () => [
            props.title !== undefined
              ? h(
                  Title,
                  { ...props.titleProps, class: props.classNames?.title },
                  () => props.title,
                )
              : null,
            props.description !== undefined
              ? h(
                  Description,
                  {
                    ...props.descriptionProps,
                    class: props.classNames?.description,
                  },
                  () => props.description,
                )
              : null,
          ]),
        );
      }

      if (props.actions !== undefined) {
        nodes.push(
          h(
            Actions,
            { ...props.actionsProps, class: props.classNames?.actions },
            () => props.actions,
          ),
        );
      }

      return h(Root, { ...attrs, class: props.class }, () => nodes);
    };
  },
});
// #endregion

export const Toolbar = Object.assign(ToolbarShorthand, {
  Actions,
  Description,
  Heading,
  Root,
  Title,
});

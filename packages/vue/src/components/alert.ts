import {
  PhCheckCircle,
  PhInfo,
  PhWarning,
  PhWarningCircle,
} from "@phosphor-icons/vue";
import type { AlertContract, AlertRootContract } from "@pisagor/contracts";
import { type AlertVariantProps, alertRecipe } from "@pisagor/recipes";
import { defineComponent, h } from "vue";
import type { Component, PropType, VNodeChild } from "vue";
import { type ClassValue, createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Alert",
  recipe: alertRecipe,
});
const Root = withProvider<AlertRootContract>("div", {
  name: "Root",
});

const Title = withContext("div", {
  name: "Title",
});

const Description = withContext("div", {
  name: "Description",
});

const Action = withContext("div", {
  name: "Action",
});
// #endregion

// #region Shorthand
const DEFAULT_ICONS: Record<string, Component | undefined> = {
  destructive: PhWarningCircle,
  info: PhInfo,
  success: PhCheckCircle,
  warning: PhWarning,
};

export interface AlertProps extends AlertRootContract, AlertContract {
  action?: VNodeChild;
  description?: VNodeChild;
  icon?: VNodeChild;
  title?: VNodeChild;
  class?: unknown;
  /** Extra props forwarded to the alert action element */
  actionProps?: Record<string, unknown>;
  /** Extra props forwarded to the alert description element */
  descriptionProps?: Record<string, unknown>;
  /** Extra props forwarded to the alert title element */
  titleProps?: Record<string, unknown>;
}

export const AlertShorthand = defineComponent({
  inheritAttrs: false,
  name: "Alert",
  props: {
    action: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    actionProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    classNames: {
      default: undefined,
      type: Object as PropType<AlertProps["classNames"]>,
    },
    description: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    descriptionProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
    icon: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    title: {
      default: undefined,
      type: [String, Object, Array] as PropType<VNodeChild>,
    },
    titleProps: {
      default: undefined,
      type: Object as PropType<Record<string, unknown>>,
    },
    variant: {
      default: undefined,
      type: String as PropType<AlertVariantProps["variant"]>,
    },
  },
  setup(props, { attrs }) {
    return () => {
      const nodes: VNodeChild[] = [];

      if (props.icon !== undefined) {
        if (props.icon !== null) {
          nodes.push(props.icon);
        }
      } else {
        const DefaultIcon = DEFAULT_ICONS[props.variant ?? "default"];
        if (DefaultIcon) {
          nodes.push(h(DefaultIcon));
        }
      }

      if (props.title !== undefined) {
        nodes.push(h(Title, { ...props.titleProps }, () => props.title));
      }

      if (props.description !== undefined) {
        nodes.push(
          h(
            Description,
            { ...props.descriptionProps },
            () => props.description,
          ),
        );
      }

      if (props.action !== undefined) {
        nodes.push(h(Action, { ...props.actionProps }, () => props.action));
      }

      return h(
        Root,
        {
          ...attrs,
          class: props.class,
          classNames: props.classNames,
          variant: props.variant,
        },
        () => nodes,
      );
    };
  },
});
// #endregion

export const Alert = Object.assign(AlertShorthand, {
  Action,
  Description,
  Root,
  Title,
});

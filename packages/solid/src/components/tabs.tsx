import { Tabs as TabsPrimitive } from "@ark-ui/solid";
import type {
  TabContentProps,
  TabListProps,
  TabTriggerProps,
  TabsRootProps as TabsRootPrimitiveProps,
} from "@ark-ui/solid";
import type {
  TabsPresetItem as BaseTabsPresetItem,
  TabsRootContract,
  TabsContract,
} from "@pisagor/contracts";
import { type TabsVariantProps, tabsRecipe } from "@pisagor/recipes";
import type { Component, JSX, ComponentProps } from "solid-js";
import { For, Show, splitProps } from "solid-js";
import { createSlotContext } from "../internal";

// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "Tabs",
  recipe: tabsRecipe,
});
// #endregion

export type LocalTabsRootProps = TabsRootPrimitiveProps & TabsRootContract;

interface TabsPresetItem extends Omit<BaseTabsPresetItem, "label" | "content"> {
  label: JSX.Element;
  content: JSX.Element;
}

export type TabsListProps = TabListProps &
  TabsVariantProps & {
    /**
     * Whether to render the animated active-tab indicator.
     *
     * @defaultValue true
     */
    showIndicator?: boolean;
  };
export type TabsTriggerProps = TabTriggerProps;
export type TabsContentProps = TabContentProps;

export const Root: Component<LocalTabsRootProps> = withProvider<
  ComponentProps<typeof TabsPrimitive.Root> & TabsRootContract
>(TabsPrimitive.Root, { name: "Root" });

export function List(props: TabsListProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "variant",
    "children",
    "class",
    "showIndicator",
  ]);
  const styles = useStyles();
  const variant = () => local.variant ?? "default";

  return (
    <TabsPrimitive.List
      {...rest}
      class={styles.slots.list({ class: local.class, variant: variant() })}
    >
      {local.children}
      <Show when={local.showIndicator ?? true}>
        <TabsPrimitive.Indicator
          class={styles.slots.indicator({ variant: variant() })}
        />
      </Show>
    </TabsPrimitive.List>
  );
}

export const Trigger: Component<TabsTriggerProps> = withContext<
  ComponentProps<typeof TabsPrimitive.Trigger>
>(TabsPrimitive.Trigger, { name: "Trigger" });

export const Content: Component<TabsContentProps> = withContext<
  ComponentProps<typeof TabsPrimitive.Content>
>(TabsPrimitive.Content, { name: "Content" });

export interface TabsProps
  extends Omit<LocalTabsRootProps, "children">, TabsContract {
  items?: TabsPresetItem[];
  /**
   * Whether to render the animated active-tab indicator.
   *
   * @defaultValue true
   */
  showIndicator?: boolean;
}

export function TabsShorthand(props: TabsProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "variant",
    "items",
    "showIndicator",
  ]);

  return (
    <Root {...rest}>
      <List showIndicator={local.showIndicator} variant={local.variant}>
        <For each={local.items}>
          {(tab) => (
            <Trigger disabled={tab.disabled} value={tab.value}>
              {tab.label}
            </Trigger>
          )}
        </For>
      </List>
      <For each={local.items}>
        {(tab) => <Content value={tab.value}>{tab.content}</Content>}
      </For>
    </Root>
  );
}

export type { TabsRootProps } from "@ark-ui/solid";

export const Tabs = Object.assign(TabsShorthand, {
  Content,
  List,
  Root,
  Trigger,
});

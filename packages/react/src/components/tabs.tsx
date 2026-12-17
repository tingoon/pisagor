import { Tabs as ArkTabs } from "@ark-ui/react/tabs";
import type {
  TabContentProps,
  TabListProps,
  TabTriggerProps,
  TabsRootProps as TabsRootPrimitiveProps,
} from "@ark-ui/react/tabs";
import type {
  TabsPresetItem as BaseTabsPresetItem,
  TabsRootContract,
  TabsContract,
} from "@pisagor/contracts";
import { tabsRecipe } from "@pisagor/recipes";
import type { FunctionComponent, ReactNode } from "react";
import { createSlotContext } from "../internal";

// #region Context
const { withContext, withProvider } = createSlotContext({
  name: "Tabs",
  recipe: tabsRecipe,
});
// #endregion

// #region Types
export type TabsRootProps = TabsRootPrimitiveProps & TabsRootContract;

interface TabsPresetItem extends Omit<BaseTabsPresetItem, "label" | "content"> {
  label: ReactNode;
  content: ReactNode;
}

export type TabsListProps = TabListProps;

export type TabsTriggerProps = TabTriggerProps;

export type TabsContentProps = TabContentProps;

export interface TabsProps
  extends Omit<TabsRootProps, "children">, TabsContract {
  items?: TabsPresetItem[];
  /**
   * Whether to render the animated active-tab indicator.
   *
   * @defaultValue true
   */
  showIndicator?: boolean;
}
// #endregion

// #region Anatomy
export const TabsRoot = withProvider(
  ArkTabs.Root,
  "root",
) as FunctionComponent<TabsRootProps>;

export const TabsList = withContext(ArkTabs.List, "list");

export const TabsIndicator = withContext(ArkTabs.Indicator, "indicator");

export const TabsTrigger = withContext(ArkTabs.Trigger, "trigger");

export const TabsContent = withContext(ArkTabs.Content, "content");
// #endregion

// #region Shorthand
export function TabsShorthand({
  variant,
  items,
  showIndicator = true,
  ...rest
}: TabsProps) {
  return (
    <TabsRoot {...rest} variant={variant}>
      <TabsList>
        {items?.map((tab) => (
          <TabsTrigger
            disabled={tab.disabled}
            key={tab.value}
            value={tab.value}
          >
            {tab.label}
          </TabsTrigger>
        ))}
        {showIndicator ? <TabsIndicator /> : null}
      </TabsList>

      {items?.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.content}
        </TabsContent>
      ))}
    </TabsRoot>
  );
}
// #endregion

export const Tabs = Object.assign(TabsShorthand, {
  Content: TabsContent,
  Indicator: TabsIndicator,
  List: TabsList,
  Root: TabsRoot,
  Trigger: TabsTrigger,
});

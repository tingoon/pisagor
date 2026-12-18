import { Tabs as ArkTabs } from "@ark-ui/react/tabs";
import type {
  TabsPresetItem as BaseTabsPresetItem,
  TabsContract,
} from "@pisagor/contracts";
import { tabsRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Tabs",
  recipe: tabsRecipe,
});

const Root = withProvider(ArkTabs.Root, "root");

const List = withContext(ArkTabs.List, "list");

const Indicator = withContext(ArkTabs.Indicator, "indicator");

const Trigger = withContext(ArkTabs.Trigger, "trigger");

const Content = withContext(ArkTabs.Content, "content");
// #endregion

interface PresetItem extends Omit<BaseTabsPresetItem, "label" | "content"> {
  label: ReactNode;
  content: ReactNode;
}

export type TabsListProps = ArkTabs.ListProps;

export type TabsTriggerProps = ArkTabs.TriggerProps;

export type TabsContentProps = ArkTabs.ContentProps;

// #region Shorthand
export interface TabsProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "classNames">,
    TabsContract {
  items?: PresetItem[];
  /**
   * Whether to render the animated active-tab indicator.
   *
   * @defaultValue true
   */
  showIndicator?: boolean;
}

function TabsShorthand({
  variant,
  items,
  showIndicator = true,
  ...rest
}: TabsProps) {
  return (
    <Root {...rest} variant={variant}>
      <List>
        {items?.map((tab) => (
          <Trigger disabled={tab.disabled} key={tab.value} value={tab.value}>
            {tab.label}
          </Trigger>
        ))}
        {showIndicator ? <Indicator /> : null}
      </List>

      {items?.map((tab) => (
        <Content key={tab.value} value={tab.value}>
          {tab.content}
        </Content>
      ))}
    </Root>
  );
}
// #endregion

export const Tabs = Object.assign(TabsShorthand, {
  Content,
  Indicator,
  List,
  Root,
  Trigger,
});

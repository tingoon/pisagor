import { ark, type HTMLArkProps } from "@ark-ui/solid";
import type {
  AnnouncementContract,
  AnnouncementRootContract,
} from "@pisagor/contracts";
import { announcementRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import { createSlotContext } from "../internal";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Announcement",
  recipe: announcementRecipe,
});
// #endregion

// #region Types
export type AnnouncementTitleProps = ComponentProps<"span">;
export type AnnouncementRootProps = HTMLArkProps<"div"> &
  AnnouncementRootContract & {
    role?: "status" | "alert";
  };

const Root: Component<AnnouncementRootProps> = withProvider<
  ComponentProps<typeof ark.div> & AnnouncementRootContract
>(ark.div, {
  defaultProps: { role: "status" },
  name: "Root",
});

const Title = withContext<ComponentProps<"span">>("span", {
  name: "Title",
});
// #endregion

// #region Shorthand
export interface AnnouncementProps
  extends
    Omit<AnnouncementRootProps, "children" | "title">,
    AnnouncementContract {
  badge?: JSX.Element;
  title?: JSX.Element;
  /** Extra props forwarded to the announcement title element */
  titleProps?: Omit<AnnouncementTitleProps, "children" | "class">;
}

function AnnouncementShorthand(props: AnnouncementProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "badge",
    "title",
    "titleProps",
    "classNames",
  ]);

  return (
    <Root {...rest}>
      {local.badge}
      <Show when={local.title !== undefined}>
        <Title {...local.titleProps} class={local.classNames?.title}>
          {local.title}
        </Title>
      </Show>
    </Root>
  );
}
// #endregion

export const Announcement = Object.assign(AnnouncementShorthand, {
  Root,
  Title,
});

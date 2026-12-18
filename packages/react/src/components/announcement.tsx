import type { AnnouncementContract } from "@pisagor/contracts";
import { announcementRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";

// #region Anatomy
const { withContext, withProvider } = createSlotContext({
  name: "Announcement",
  recipe: announcementRecipe,
});

const Root = withProvider("div", "root");

const Title = withContext("span", "title");
// #endregion

// #region Shorthand
export interface AnnouncementProps
  extends
    Omit<
      ComponentProps<typeof Root>,
      "children" | "role" | "title" | "classNames"
    >,
    AnnouncementContract {
  role?: "status" | "alert";
  badge?: ReactNode;
  title?: ReactNode;
  /** Extra props forwarded to the announcement title element */
  titleProps?: Omit<ComponentProps<typeof Title>, "children" | "className">;
}

function AnnouncementShorthand({
  badge,
  title,
  titleProps,
  ...rest
}: AnnouncementProps) {
  return (
    <Root {...rest}>
      {badge}
      {title !== undefined && <Title {...titleProps}>{title}</Title>}
    </Root>
  );
}
// #endregion

export const Announcement = Object.assign(AnnouncementShorthand, {
  Root,
  Title,
});

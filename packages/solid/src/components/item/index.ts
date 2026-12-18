import {
  Actions,
  Content,
  Description,
  Footer,
  Header,
  Media,
  Root,
  Title,
} from "./item";
import { ItemGroup, ItemSeparator } from "./item-group";

export type {
  ItemActionsProps,
  ItemContentProps,
  ItemDescriptionProps,
  ItemFooterProps,
  ItemHeaderProps,
  ItemMediaProps,
  ItemProps,
  ItemTitleProps,
} from "./item";
export type { ItemGroupProps, ItemSeparatorProps } from "./item-group";

export const Item = Object.assign(Root, {
  Actions,
  Content,
  Description,
  Footer,
  Group: ItemGroup,
  Header,
  Media,
  Separator: ItemSeparator,
  Title,
});

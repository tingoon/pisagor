import { useListCollection } from "@ark-ui/react/collection";
import type { CollectionItem } from "@ark-ui/react/collection";
import { Portal } from "@ark-ui/react/portal";
import { useFilter } from "@ark-ui/react/locale";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import type {
  CommandContract,
  CommandDialogContract,
  CommandPresetItem,
  CommandRootContract,
} from "@pisagor/contracts";
import { commandRecipe } from "@pisagor/recipes";
import {
  type ComponentProps,
  Fragment,
  type ReactElement,
  type ReactNode,
} from "react";
import { createSlotContext } from "../utils";
import type { ComboboxRootProps } from "./combobox";
import { Combobox } from "./combobox";
import { Dialog as DialogPrimitive } from "./dialog";
import { InputGroup } from "./input-group";
import { useLocale } from "./provider/context";
import { Separator } from "./separator";

// #region Anatomy
const { useClassNames, useSlots, withContext, withProvider } =
  createSlotContext({
    name: "Command",
    recipe: commandRecipe,
  });

const RootBase = withProvider(Combobox.Root, {
  slot: "root",
  defaultProps: {
    closeOnSelect: false,
    disableLayer: true,
    inputBehavior: "autohighlight",
    loopFocus: false,
    open: true,
    selectionBehavior: "clear",
    showIndicator: false,
  },
});

const Control = withContext(Combobox.Control, "control");

const Input = Combobox.Input;

const Content = withContext(Combobox.Content, "content");

const List = withContext(Combobox.List, "list");

const Empty = withContext(Combobox.Empty, "empty");

const Separator_ = withContext(Separator, "separator");

const Shortcut = withContext("span", "shortcut");

const Footer = withContext("div", "footer");
// #endregion

export type CommandRootProps<T extends CollectionItem = CollectionItem> = Omit<
  ComponentProps<typeof RootBase>,
  "collection" | "emptyText" | "items" | "placeholder" | "recipe"
> &
  CommandRootContract & {
    collection?: ComboboxRootProps<T>["collection"];
  };

/** Always-open combobox tuned for command palettes. */
function Root<T extends CollectionItem = CollectionItem>(
  props: CommandRootProps<T>,
) {
  return <RootBase {...(props as ComponentProps<typeof RootBase>)} />;
}

export interface CommandItem extends Omit<CommandPresetItem, "label" | "icon"> {
  icon?: ReactNode;
  label: string;
}

export interface CommandDialogProps
  extends
    Omit<ComponentProps<typeof DialogPrimitive.Root>, "recipe" | "classNames">,
    Omit<CommandDialogContract, "description" | "title"> {
  /** The command palette. */
  children?: ReactNode;
  /** Visually hidden dialog description. */
  description?: string;
  /** Command style recipe override (dialog content and header slots). */
  recipe?: typeof commandRecipe;
  /** Visually hidden dialog title. */
  title?: string;
  /** Element that opens the dialog. */
  trigger?: ReactElement;
}

// #region Shorthand
export interface CommandProps
  extends
    Omit<
      CommandRootProps<CommandItem>,
      "children" | "classNames" | "collection" | "recipe"
    >,
    Omit<CommandContract, "emptyText" | "items" | "placeholder">,
    CommandRootContract {
  /** Text shown when no item matches. */
  emptyText?: ReactNode;
  /** Footer content, such as keyboard hints. */
  footer?: ReactNode;
  /** Items; grouped by `group` and filtered as the user types. */
  items: CommandItem[];
  /** Search input placeholder. */
  placeholder?: string;
}

function CommandShorthand({
  emptyText,
  footer,
  items,
  onInputValueChange,
  placeholder,
  ...rest
}: CommandProps) {
  const { m } = useLocale();
  const { contains } = useFilter({ sensitivity: "base" });
  const { collection, filter } = useListCollection({
    filter: contains,
    groupBy: (item) => item.group ?? "",
    initialItems: items,
    itemToString: (item) => item.label,
    itemToValue: (item) => item.value,
  });
  const groups = collection.group();

  return (
    <Root
      {...rest}
      collection={collection as CommandRootProps["collection"]}
      onInputValueChange={(details) => {
        filter(details.inputValue);
        onInputValueChange?.(details);
      }}
    >
      <SearchInput placeholder={m("command.placeholder", placeholder)} />

      <Content>
        <Empty>{emptyText ?? m("command.empty")}</Empty>

        <ListArea>
          <List>
            {groups.map(([group, groupItems], index) => {
              const content = groupItems.map((item) => (
                <Combobox.Item item={item} key={item.value}>
                  {item.icon}
                  {item.label}
                  {item.shortcut && <Shortcut>{item.shortcut}</Shortcut>}
                </Combobox.Item>
              ));

              return group ? (
                <Combobox.ItemGroup key={group}>
                  <Combobox.ItemGroupLabel>{group}</Combobox.ItemGroupLabel>
                  {content}
                  {index < groups.length - 1 && <Separator_ />}
                </Combobox.ItemGroup>
              ) : (
                <Fragment key="ungrouped">{content}</Fragment>
              );
            })}
          </List>
        </ListArea>
      </Content>

      {footer !== undefined && <Footer>{footer}</Footer>}
    </Root>
  );
}

/** Search field with a leading icon, used by the shorthand. */
function SearchInput({ placeholder }: Pick<CommandProps, "placeholder">) {
  const classNames = useClassNames();
  const slots = useSlots();

  return (
    <Control>
      <InputGroup className={slots.input({ className: classNames?.input })}>
        <InputGroup.Addon>
          <MagnifyingGlassIcon
            aria-hidden
            className={slots.inputIcon({ className: classNames?.inputIcon })}
          />
        </InputGroup.Addon>
        <Combobox.Input
          render={<InputGroup.Input autoFocus placeholder={placeholder} />}
        />
      </InputGroup>
    </Control>
  );
}

/** Height-capped list region used by the shorthand. */
const ListArea = withContext("div", "listWrapper");

/** Command palette in a dialog. */
function Dialog({
  children,
  description,
  recipe = commandRecipe,
  title,
  trigger,
  ...rest
}: CommandDialogProps) {
  const { m } = useLocale();
  const slots = recipe();

  return (
    <DialogPrimitive.Root size="lg" {...rest}>
      {trigger !== undefined && <DialogPrimitive.Trigger render={trigger} />}

      <Portal>
        <DialogPrimitive.Backdrop />

        <DialogPrimitive.Positioner>
          <DialogPrimitive.Content className={slots.dialogContent()}>
            <DialogPrimitive.Header className={slots.dialogHeader()}>
              <DialogPrimitive.Title>
                {m("command.title", title)}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description>
                {m("command.description", description)}
              </DialogPrimitive.Description>
            </DialogPrimitive.Header>

            {children}
          </DialogPrimitive.Content>
        </DialogPrimitive.Positioner>
      </Portal>
    </DialogPrimitive.Root>
  );
}

Dialog.displayName = "Command.Dialog";
// #endregion

export const Command = Object.assign(CommandShorthand, {
  Content,
  Control,
  Dialog,
  Empty,
  Footer,
  Input,
  Item: Combobox.Item,
  ItemGroup: Combobox.ItemGroup,
  ItemGroupLabel: Combobox.ItemGroupLabel,
  List,
  Root,
  Separator: Separator_,
  Shortcut,
});

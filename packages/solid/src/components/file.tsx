import type { FileContract, FileRootContract } from "@pisagor/contracts";
import { type FileVariantProps, fileRecipe } from "@pisagor/recipes";
import type { Component, ComponentProps, JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import { FileIcon, createSlotContext } from "../internal";
import { Format } from "./format";

export type FileContentProps = ComponentProps<"div">;
export type FileRootProps = ComponentProps<"div"> & FileRootContract;
// #region Anatomy
const { useStyles, withContext, withProvider } = createSlotContext({
  name: "File",
  recipe: fileRecipe,
});
// #endregion

export type FileMediaProps = ComponentProps<"div"> & FileVariantProps;
export type FileNameProps = ComponentProps<"div">;
export type FileMetaProps = ComponentProps<"div">;

export interface FileSizeProps extends Omit<ComponentProps<"div">, "children"> {
  value: number;
}

export type FileActionsProps = ComponentProps<"div">;
const Root: Component<FileRootProps> = withProvider<
  ComponentProps<"div"> & FileRootContract
>("div", { name: "Root" });

function Media(props: FileMediaProps): JSX.Element {
  const [local, rest] = splitProps(props, ["variant", "children", "class"]);
  const styles = useStyles();
  const variant = () => local.variant ?? "icon";

  return (
    <div
      {...rest}
      class={styles.slots.media({ class: local.class, variant: variant() })}
      data-file-media=""
      data-variant={variant()}
    >
      {local.children ?? <FileIcon />}
    </div>
  );
}

const Content: Component<FileContentProps> = withContext<ComponentProps<"div">>(
  "div",
  {
    name: "Content",
  },
);

const Name: Component<FileNameProps> = withContext<ComponentProps<"div">>(
  "div",
  {
    name: "Name",
  },
);

const Meta: Component<FileMetaProps> = withContext<ComponentProps<"div">>(
  "div",
  {
    name: "Meta",
  },
);

function Size(props: FileSizeProps): JSX.Element {
  const [local, rest] = splitProps(props, ["value", "class"]);
  const styles = useStyles();

  return (
    <div
      {...rest}
      class={styles.slots.size({ class: local.class })}
      data-file-size=""
    >
      <Format.Byte value={local.value} />
    </div>
  );
}

const Actions: Component<FileActionsProps> = withContext<ComponentProps<"div">>(
  "div",
  {
    name: "Actions",
  },
);

export interface FileProps
  extends Omit<FileRootProps, "children">, FileContract {
  size?: number;
  meta?: JSX.Element;
  name: JSX.Element;
  actions?: JSX.Element;
  media?: JSX.Element;
}

function FileShorthand(props: FileProps): JSX.Element {
  const [local, rest] = splitProps(props, [
    "size",
    "name",
    "meta",
    "actions",
    "media",
  ]);

  return (
    <Root {...rest}>
      <Media>{local.media}</Media>
      <Content>
        <Name>{local.name}</Name>
        <Show when={local.meta}>
          <Meta>{local.meta}</Meta>
        </Show>
        <Show when={local.size !== undefined}>
          <Size value={local.size!} />
        </Show>
      </Content>
      <Show when={local.actions}>
        <Actions>{local.actions}</Actions>
      </Show>
    </Root>
  );
}

export const File = Object.assign(FileShorthand, {
  Actions,
  Content,
  Media,
  Meta,
  Name,
  Root,
  Size,
});

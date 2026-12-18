import { FileIcon } from "@phosphor-icons/react";
import type { FileContract } from "@pisagor/contracts";
import { type FileVariantProps, fileRecipe } from "@pisagor/recipes";
import type { ComponentProps, ReactNode } from "react";
import { createSlotContext } from "../utils";
import { Format } from "./format";

// #region Anatomy
const { useSlots, withContext, withProvider } = createSlotContext({
  name: "File",
  recipe: fileRecipe,
});

const Root = withProvider("div", "root");

function Media({
  variant = "icon",
  children,
  className,
  ...rest
}: ComponentProps<"div"> & FileVariantProps) {
  const slots = useSlots();

  return (
    <div
      {...rest}
      className={slots.media({ className, variant })}
      data-file-media=""
      data-variant={variant}
    >
      {children ?? <FileIcon />}
    </div>
  );
}

const Content = withContext("div", "content");

const Name = withContext("div", "name");

const Meta = withContext("div", "meta");

function Size({
  value,
  className,
  ...rest
}: Omit<ComponentProps<"div">, "children"> & {
  value: number;
}) {
  const slots = useSlots();

  return (
    <div {...rest} className={slots.size({ className })} data-file-size="">
      <Format.Byte value={value} />
    </div>
  );
}

const Actions = withContext("div", "actions");
// #endregion

// #region Shorthand
export interface FileProps
  extends
    Omit<ComponentProps<typeof Root>, "children" | "classNames">,
    FileContract {
  actions?: ReactNode;
  media?: ReactNode;
  meta?: ReactNode;
  name: ReactNode;
  size?: number;
}

function FileShorthand({
  size,
  name,
  actions,
  media,
  meta,
  ...rest
}: FileProps) {
  return (
    <Root {...rest}>
      <Media>{media}</Media>

      <Content>
        <Name>{name}</Name>

        {meta ? <Meta>{meta}</Meta> : null}

        {size !== undefined ? <Size value={size} /> : null}
      </Content>

      {actions ? <Actions>{actions}</Actions> : null}
    </Root>
  );
}

Media.displayName = "File.Media";
Size.displayName = "File.Size";
// #endregion

const fileParts = {
  Actions,
  Content,
  Media,
  Meta,
  Name,
  Root,
  Size,
};

export const FileItem = Object.assign(FileShorthand, fileParts);

/** @deprecated Use `FileItem`. `File` shadows the global `File` constructor. */
export const File = Object.assign(FileShorthand, fileParts);

import { cn } from "@pisagor/utils";
import type { ComponentProps } from "react";
import type { AppShellRegionPosition } from "./app-shell.context";
import { useAppShell } from "./app-shell.context";
import { regionPositionClasses } from "./region";

export interface AppShellHeaderProps extends ComponentProps<"header"> {
  /**
   * Scroll behavior for the page header row inside `AppShell.Main`.
   *
   * - `fixed` — stays in the viewport while the page scrolls.
   * - `relative` — scrolls with the page in normal document flow.
   *
   * @defaultValue "fixed"
   */
  position?: AppShellRegionPosition;
}

/** Renders the `<main>` landmark (page header + content). */
export type AppShellMainProps = ComponentProps<"main">;

export type AppShellContentProps = ComponentProps<"div">;

export function AppShellMain({ className, style, ...rest }: AppShellMainProps) {
  const { slots } = useAppShell();

  return (
    <main
      {...rest}
      className={slots.main({ className })}
      data-app-shell-main=""
      style={{ gridArea: "main", ...style }}
    />
  );
}

export function AppShellHeader({
  position = "fixed",
  className,
  ...rest
}: AppShellHeaderProps) {
  const { slots } = useAppShell();

  return (
    <header
      {...rest}
      className={cn(
        slots.header(),
        regionPositionClasses(slots, position, "row", "header"),
        className,
      )}
      data-app-shell-header=""
      data-position={position}
    />
  );
}

export function AppShellContent({ className, ...rest }: AppShellContentProps) {
  const { slots } = useAppShell();

  return (
    <div
      {...rest}
      className={slots.content({ className })}
      data-app-shell-content=""
    />
  );
}

// #region Display Names
AppShellMain.displayName = "AppShell.Main";
AppShellHeader.displayName = "AppShell.Header";
AppShellContent.displayName = "AppShell.Content";
// #endregion

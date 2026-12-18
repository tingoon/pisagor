<script lang="ts">
  import type { AppShellRootContract } from "@pisagor/contracts";
  import { useHotkey } from "@ark-ui/svelte";
  import { appShellRecipe } from "@pisagor/recipes";
  import { cn } from "@pisagor/utils";
  import { untrack } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    APP_SHELL_DEFAULT_INSPECTOR_RESIZABLE_PROPS,
    APP_SHELL_DEFAULT_PANEL_RESIZABLE_PROPS,
    setAppShellContext,
    ZERO_FIXED_STACK_VARS,
    ZERO_REGION_VARS,
  } from "./app-shell.context";
  import type {
    AppShellFixedStackVar,
    AppShellPlacement,
    AppShellRailState,
    AppShellRegionVar,
    AppShellSideState,
  } from "./app-shell.context";

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "style"> &
    AppShellRootContract & {
      children?: import("svelte").Snippet;
      style?: string | undefined;
      /**
       * Whether to disable the `mod+\\` hotkey that toggles the start panel.
       *
       * @defaultValue false
       */
      disableHotkey?: boolean;
    } & {
      recipe?: typeof appShellRecipe;
    };

  let {
    disableHotkey = false,
    recipe = appShellRecipe,
    class: className,
    style,
    children,
    ...rest
  }: Props = $props();

  const slots = $derived(recipe());
  let regionRevision = $state(0);
  let regionVars = $state({ ...ZERO_REGION_VARS });
  let fixedStackVars = $state({ ...ZERO_FIXED_STACK_VARS });
  let regionResizing = $state(false);
  let bannerCount = $state(0);
  let navigationCount = $state(0);
  let shellElement = $state<HTMLDivElement | null>(null);

  const panelStates: Partial<Record<AppShellPlacement, AppShellSideState>> = {};
  const inspectorStates: Partial<Record<AppShellPlacement, AppShellSideState>> =
    {};
  const railStates: Partial<Record<AppShellPlacement, AppShellRailState>> = {};

  const hasBanner = $derived(bannerCount > 0);
  const hasNavigation = $derived(navigationCount > 0);

  // These run inside child `$effect`s; read current state untracked so the
  // caller's effect doesn't depend on what it writes (effect_update_depth_exceeded).
  function notifyRegionChange() {
    regionRevision = untrack(() => regionRevision) + 1;
  }

  function setRegionVar(name: AppShellRegionVar, value: string) {
    const current = untrack(() => regionVars);
    if (current[name] === value) return;
    regionVars = { ...current, [name]: value };
  }

  function setFixedStackVar(name: AppShellFixedStackVar, value: string) {
    const current = untrack(() => fixedStackVars);
    if (current[name] === value) return;
    fixedStackVars = { ...current, [name]: value };
  }

  function registerBanner() {
    bannerCount += 1;

    return () => {
      bannerCount = Math.max(0, bannerCount - 1);
    };
  }

  function registerNavigation() {
    navigationCount += 1;

    return () => {
      navigationCount = Math.max(0, navigationCount - 1);
    };
  }

  useHotkey(() => ({
    action: () => {
      panelStates.start?.toggle();
    },
    enabled: !disableHotkey,
    hotkey: "mod+\\",
  }));

  setAppShellContext({
    get defaultInspectorResizableProps() {
      return APP_SHELL_DEFAULT_INSPECTOR_RESIZABLE_PROPS;
    },
    get defaultPanelResizableProps() {
      return APP_SHELL_DEFAULT_PANEL_RESIZABLE_PROPS;
    },
    get fixedStackVars() {
      return fixedStackVars;
    },
    get hasBanner() {
      return hasBanner;
    },
    get hasNavigation() {
      return hasNavigation;
    },
    inspectorStates,
    notifyRegionChange,
    panelStates,
    railStates,
    get regionResizing() {
      return regionResizing;
    },
    get regionRevision() {
      return regionRevision;
    },
    get regionVars() {
      return regionVars;
    },
    registerBanner,
    registerNavigation,
    setFixedStackVar,
    setRegionResizing: (value: boolean) => {
      regionResizing = value;
    },
    setRegionVar,
    get shellElement() {
      return shellElement;
    },
    get slots() {
      return slots;
    },
  });

  const APP_SHELL_GRID_COLUMNS = `
  var(--app-shell-start-inspector-width, 0px)
  var(--app-shell-start-rail-width, 0px)
  var(--app-shell-start-panel-width, 0px)
  minmax(0, 1fr)
  var(--app-shell-end-panel-width, 0px)
  var(--app-shell-end-rail-width, 0px)
  var(--app-shell-end-inspector-width, 0px)
  `;

  const APP_SHELL_CONTENT_ROW =
    '"start-inspector start-rail start-panel main end-panel end-rail end-inspector"';
  const APP_SHELL_NAV_ROW =
    '"start-inspector navigation navigation navigation navigation navigation end-inspector"';
  const APP_SHELL_BANNER_ROW =
    '"banner banner banner banner banner banner banner"';

  const gridTemplateAreas = $derived.by(() => {
    if (hasBanner && hasNavigation) {
      return `${APP_SHELL_BANNER_ROW}\n${APP_SHELL_NAV_ROW}\n${APP_SHELL_CONTENT_ROW}`;
    }
    if (hasBanner) return `${APP_SHELL_BANNER_ROW}\n${APP_SHELL_CONTENT_ROW}`;
    if (hasNavigation) return `${APP_SHELL_NAV_ROW}\n${APP_SHELL_CONTENT_ROW}`;

    return APP_SHELL_CONTENT_ROW;
  });

  const gridTemplateRows = $derived(
    [
      ...(hasBanner ? ["auto"] : []),
      ...(hasNavigation ? ["auto"] : []),
      "auto",
    ].join(" "),
  );

  const shellStyle = $derived(
    [
      ...Object.entries(regionVars).map(([k, v]) => `${k}: ${v}`),
      ...Object.entries(fixedStackVars).map(([k, v]) => `${k}: ${v}`),
      `grid-template-areas: ${gridTemplateAreas}`,
      `grid-template-columns: ${APP_SHELL_GRID_COLUMNS}`,
      `grid-template-rows: ${gridTemplateRows}`,
      style ?? "",
    ]
      .filter(Boolean)
      .join("; "),
  );
</script>

<div
  {...rest}
  class={slots.root({ class: cn(className) })}
  data-resizing={regionResizing ? "" : undefined}
  style={shellStyle}
  bind:this={shellElement}
  data-app-shell-root=""
>
  {@render children?.()}
</div>

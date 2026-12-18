import { PhX } from "@phosphor-icons/vue";
import type { SidebarRootContract } from "@pisagor/contracts";
import { sheetRecipe, sidebarRecipe } from "@pisagor/recipes";
import { cn } from "@pisagor/utils";

type ClassValue = Parameters<typeof cn>[0];

import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  type PropType,
  reactive,
  ref,
  Teleport,
  watchEffect,
} from "vue";
import { useIsMobile } from "../hooks/use-is-mobile";
import { createContext, createSlotContext } from "../utils";
import { Button } from "./button";
import { useLocale } from "./provider/context";
import { Sheet } from "./sheet";
import { Tooltip, type TooltipProps } from "./tooltip";

// #region Anatomy
const {
  provideStyles: provideSidebarStyles,
  useOptionalStyles: useOptionalSidebarStyles,
  withContext,
} = createSlotContext({
  name: "Sidebar",
  recipe: sidebarRecipe,
});

/**
 * Slots from the nearest Sidebar root, or the default recipe when used
 * standalone.
 */
function useSidebarSlots() {
  const styles = useOptionalSidebarStyles();

  return () => styles?.slots ?? sidebarRecipe();
}
// #endregion

// #region Types
type SidebarState = "expanded" | "collapsed";

type SidebarPlacement = "left" | "right";
type SidebarVariant = "sidebar" | "floating" | "inset";
type SidebarCollapsible = "offcanvas" | "icon" | "none";

export interface SidebarProps {
  className?: string;
  collapsible?: SidebarCollapsible;
  placement?: SidebarPlacement;
  variant?: SidebarVariant;
}

export type SidebarProviderProps = Omit<SidebarProps, "className"> &
  SidebarRootContract;

interface SidebarContextValue {
  isMobile: boolean;
  open: boolean;
  openMobile: boolean;
  state: SidebarState;
  setOpen: (value: boolean | ((current: boolean) => boolean)) => void;
  setOpenMobile: (value: boolean) => void;
  toggleSidebar: () => void;
  placement: SidebarPlacement;
  collapsible: SidebarCollapsible;
}

const [provideSidebarContext, useSidebarContext] = createContext(
  "Sidebar",
)<SidebarContextValue>({ strict: false });

export const useSidebar = () => useSidebarContext();
// #endregion

// #region Helpers
const SIDEBAR_STORAGE_KEY = "sidebar_state";

type ArkPart = Parameters<typeof h>[0];
export const SidebarProvider = defineComponent({
  inheritAttrs: false,
  name: "SidebarProvider",
  props: {
    className: {
      default: undefined,
      type: String as PropType<string | undefined>,
    },
    collapsible: {
      default: "offcanvas",
      type: String as PropType<SidebarCollapsible>,
    },
    /**
     * Initial open state. A stored value in `localStorage` (`sidebar_state`)
     * wins after mount.
     */
    defaultOpen: { default: true, type: Boolean },
    /** Whether to disable the `mod+B` toggle hotkey. */
    disableHotkey: { default: false, type: Boolean },
    onOpenChange: {
      default: undefined,
      type: Function as PropType<(open: boolean) => void>,
    },
    open: { default: undefined, type: Boolean },
    placement: { default: "left", type: String as PropType<SidebarPlacement> },
    recipe: {
      default: sidebarRecipe,
      type: Function as PropType<typeof sidebarRecipe>,
    },
  },
  setup(props, { attrs, slots }) {
    const recipeSlots = computed(() => props.recipe());

    provideSidebarStyles({
      get slots() {
        return recipeSlots.value;
      },
      variants: {},
    });

    const isMobileRef = useIsMobile();
    const openMobile = ref(false);

    const internalOpen = ref<boolean>(props.defaultOpen);
    const open = ref<boolean>(props.open ?? internalOpen.value);

    watchEffect(() => {
      open.value = props.open ?? internalOpen.value;
    });

    const setOpen = (value: boolean | ((current: boolean) => boolean)) => {
      const next =
        typeof value === "function"
          ? (value as (current: boolean) => boolean)(open.value)
          : value;

      if (props.onOpenChange) {
        props.onOpenChange(next);
      } else {
        internalOpen.value = next;
      }

      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors in restricted environments.
      }
    };

    const setOpenMobile = (value: boolean) => {
      openMobile.value = value;
    };

    const toggleSidebar = () => {
      if (isMobileRef.value) {
        openMobile.value = !openMobile.value;
      } else {
        setOpen((current) => !current);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        !props.disableHotkey &&
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "b"
      ) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    onMounted(() => {
      window.addEventListener("keydown", onKeyDown);
      if (props.open !== undefined) {
        return;
      }
      try {
        const stored = localStorage.getItem(SIDEBAR_STORAGE_KEY);
        if (stored === "true" || stored === "false") {
          internalOpen.value = stored === "true";
        }
      } catch {
        // Ignore storage errors in restricted environments.
      }
    });

    onBeforeUnmount(() => {
      window.removeEventListener("keydown", onKeyDown);
    });

    const contextValue = reactive<SidebarContextValue>({
      collapsible: props.collapsible,
      isMobile: isMobileRef.value,
      open: open.value,
      openMobile: openMobile.value,
      placement: props.placement,
      setOpen: (value) => setOpen(value),
      setOpenMobile: (value) => setOpenMobile(value),
      state: open.value ? "expanded" : "collapsed",
      toggleSidebar,
    });

    watchEffect(() => {
      contextValue.isMobile = isMobileRef.value;
      contextValue.open = open.value;
      contextValue.openMobile = openMobile.value;
      contextValue.state = open.value ? "expanded" : "collapsed";
    });

    provideSidebarContext(contextValue);

    return () => {
      const variantSlots = recipeSlots.value;

      return h(
        "div",
        {
          ...attrs,
          class: cn(
            variantSlots.wrapper(),
            props.className,
            (attrs as { class?: ClassValue }).class,
          ),
          "data-part": "wrapper",
          "data-scope": "sidebar",
          style: {
            "--sidebar-width": "16rem",
            "--sidebar-width-icon": "3rem",
            ...(((attrs as { style?: unknown }).style as
              Record<string, unknown> | undefined) ?? {}),
          },
        },
        slots.default?.(),
      );
    };
  },
});

const Root = defineComponent({
  inheritAttrs: false,
  name: "Root",
  props: {
    className: { default: undefined, type: String },
    collapsible: {
      default: "offcanvas",
      type: String as PropType<SidebarCollapsible>,
    },
    placement: { default: "left", type: String as PropType<SidebarPlacement> },
    recipe: {
      default: sidebarRecipe,
      type: Function as PropType<typeof sidebarRecipe>,
    },
    variant: { default: "sidebar", type: String as PropType<SidebarVariant> },
  },
  setup(props, { attrs, slots }) {
    const { m } = useLocale();
    const ctx = useSidebarContext();

    return () => {
      if (!ctx) return null;

      const variantSlots = props.recipe();
      const padded = props.variant === "floating" || props.variant === "inset";
      const layoutSlots = props.recipe({ padded, placement: props.placement });

      if (props.collapsible === "none") {
        return h(
          "aside",
          {
            ...attrs,
            class: cn(
              variantSlots.base(),
              props.className,
              (attrs as { class?: ClassValue }).class,
            ),
            "data-part": "root",
            "data-scope": "sidebar",
          },
          slots.default?.(),
        );
      }

      if (ctx.isMobile) {
        return h(
          Sheet.Root,
          {
            onOpenChange: ({ open }: { open: boolean }) =>
              ctx.setOpenMobile(open),
            open: ctx.openMobile,
            placement: props.placement === "left" ? "left" : "right",
          },
          () =>
            h(Teleport, { to: "body" }, [
              h(Sheet.Backdrop),
              h(Sheet.Positioner, null, () =>
                h(
                  Sheet.Content,
                  {
                    ...attrs,
                    class: variantSlots.mobile(),
                    "data-mobile": "true",
                    "data-sidebar": "sidebar",
                    style: { "--sidebar-width": "18rem" },
                  },
                  () => [
                    h(
                      Sheet.Header,
                      { class: variantSlots.mobileHeader() },
                      () => [
                        h(Sheet.Title, null, () => m("sidebar.title")),
                        h(Sheet.Description, null, () =>
                          m("sidebar.description"),
                        ),
                      ],
                    ),
                    h(
                      "div",
                      { class: variantSlots.mobileBody() },
                      slots.default?.(),
                    ),
                    h(Sheet.CloseTrigger, { asChild: true }, () =>
                      h(
                        Button,
                        {
                          "aria-label": m("sheet.close"),
                          class: sheetRecipe().inline(),
                          size: "icon-sm",
                          variant: "ghost",
                        },
                        () => h(PhX),
                      ),
                    ),
                  ],
                ),
              ),
            ]),
        );
      }

      return h(
        "aside",
        {
          ...attrs,
          class: cn(
            variantSlots.peer(),
            props.className,
            (attrs as { class?: ClassValue }).class,
          ),
          "data-collapsible":
            ctx.state === "collapsed" ? props.collapsible : "",
          "data-part": "root",
          "data-placement": props.placement,
          "data-scope": "sidebar",
          "data-state": ctx.state,
          "data-variant": props.variant,
        },
        () => [
          h("div", {
            class: layoutSlots.gap(),
            "data-part": "gap",
            "data-scope": "sidebar",
          }),
          h(
            "div",
            {
              class: cn(
                layoutSlots.container(),
                props.className,
                (attrs as { class?: ClassValue }).class,
              ),
              "data-part": "container",
              "data-scope": "sidebar",
            },
            [
              h(
                "div",
                {
                  class: variantSlots.inner(),
                  "data-part": "inner",
                  "data-scope": "sidebar",
                  "data-sidebar": "sidebar",
                },
                slots.default?.(),
              ),
            ],
          ),
        ],
      );
    };
  },
});

const Content = defineComponent({
  inheritAttrs: false,
  name: "Content",
  props: {
    className: { default: undefined, type: String },
    scrollFade: { default: false, type: Boolean },
  },
  setup(props, { attrs, slots }) {
    const getSlots = useSidebarSlots();

    return () => {
      const variantSlots = getSlots();

      return h(
        "div",
        {
          ...attrs,
          class: cn(
            variantSlots.content(),
            props.className,
            (attrs as { class?: ClassValue }).class,
          ),
          "data-part": "content",
          "data-scope": "sidebar",
        },
        slots.default?.(),
      );
    };
  },
});

const Header = withContext("div", {
  defaultProps: { "data-sidebar": "header" },
  name: "Header",
});

const Footer = withContext("div", {
  defaultProps: { "data-sidebar": "footer" },
  name: "Footer",
});

export const Gap = defineComponent({
  inheritAttrs: false,
  name: "Gap",
  props: {
    padded: { default: false, type: Boolean },
    recipe: {
      default: sidebarRecipe,
      type: Function as PropType<typeof sidebarRecipe>,
    },
  },
  setup(props, { attrs }) {
    return () => {
      const variantSlots = props.recipe({ padded: props.padded });

      return h("div", {
        ...attrs,
        class: variantSlots.gap(),
        "data-part": "gap",
        "data-scope": "sidebar",
      });
    };
  },
});

const Separator = defineComponent({
  inheritAttrs: false,
  name: "Separator",
  props: {
    className: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs }) {
    const getSlots = useSidebarSlots();

    return () => {
      const variantSlots = getSlots();

      return h("div", {
        ...attrs,
        class: cn(
          variantSlots.separator(),
          props.className,
          (attrs as { class?: ClassValue }).class,
        ),
        "data-part": "separator",
        "data-scope": "sidebar",
      });
    };
  },
});

export const Rail = defineComponent({
  inheritAttrs: false,
  name: "Rail",
  props: {
    className: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    placement: { default: "left", type: String as PropType<SidebarPlacement> },
  },
  setup(props, { attrs, slots }) {
    const getSlots = useSidebarSlots();

    return () => {
      const variantSlots = getSlots();

      return h(
        "div",
        {
          ...attrs,
          class: cn(
            variantSlots.rail(),
            props.className,
            (attrs as { class?: ClassValue }).class,
          ),
          "data-part": "rail",
          "data-placement": props.placement,
          "data-scope": "sidebar",
        },
        slots.default?.(),
      );
    };
  },
});

/**
 * Toggles the sidebar; localized default `aria-label`. Pass your own icon in
 * the default slot.
 */
const Trigger = defineComponent({
  inheritAttrs: false,
  name: "Trigger",
  props: {
    className: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const { m } = useLocale();
    const getSlots = useSidebarSlots();
    const ctx = useSidebarContext();

    return () => {
      const variantSlots = getSlots();
      const onClick = attrs.onClick as
        ((event: MouseEvent) => void) | undefined;

      return h(
        Button as ArkPart,
        {
          "aria-label": m("sidebar.toggle"),
          size: "icon-md",
          variant: "ghost",
          ...attrs,
          class: cn(
            variantSlots.trigger(),
            "p-2",
            props.className,
            (attrs as { class?: ClassValue }).class,
          ),
          clickEffect: false,
          "data-part": "trigger",
          "data-scope": "sidebar",
          onClick: (event: MouseEvent) => {
            onClick?.(event);
            ctx?.toggleSidebar();
          },
        },
        slots,
      );
    };
  },
});

export const Inset = withContext("main", { name: "Inset" });

export const Input = defineComponent({
  inheritAttrs: false,
  name: "Input",
  props: {
    className: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs }) {
    const getSlots = useSidebarSlots();

    return () => {
      const variantSlots = getSlots();

      return h("input", {
        ...attrs,
        class: cn(
          variantSlots.input(),
          props.className,
          (attrs as { class?: ClassValue }).class,
        ),
        "data-part": "input",
        "data-scope": "sidebar",
      });
    };
  },
});

const Group = withContext("div", {
  defaultProps: { "data-sidebar": "group" },
  name: "Group",
});

export const GroupLabel = withContext("div", {
  defaultProps: { "data-sidebar": "group-label" },
  name: "GroupLabel",
});

export const GroupAction = defineComponent({
  inheritAttrs: false,
  name: "GroupAction",
  setup(_, { attrs, slots }) {
    const getSlots = useSidebarSlots();

    return () => {
      const variantSlots = getSlots();

      return h(
        "div",
        {
          ...attrs,
          class: cn(
            variantSlots.groupAction(),
            (attrs as { class?: ClassValue }).class,
          ),
          "data-part": "group-action",
          "data-scope": "sidebar",
        },
        slots.default?.(),
      );
    };
  },
});

export const GroupContent = withContext("div", {
  defaultProps: { "data-sidebar": "group-content" },
  name: "GroupContent",
});

export const Menu = withContext("ul", {
  defaultProps: { "data-sidebar": "menu" },
  name: "Menu",
});

export const MenuButton = defineComponent({
  inheritAttrs: false,
  name: "MenuButton",
  props: {
    className: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    isActive: { default: false, type: Boolean },
    size: { default: undefined, type: String },
    tooltip: {
      default: undefined,
      type: [String, Object] as PropType<
        string | Omit<TooltipProps, "children">
      >,
    },
  },
  setup(props, { attrs, slots }) {
    const getSlots = useSidebarSlots();

    return () => {
      const variantSlots = getSlots();

      const button = h(
        Button as ArkPart,
        {
          ...(attrs as object),
          class: cn(
            variantSlots.menuButton(),
            props.className,
            (attrs as { class?: ClassValue }).class,
          ),
          clickEffect: false,
          "data-active": props.isActive,
          "data-part": "menu-button",
          "data-scope": "sidebar",
          "data-size": props.size ?? "md",
          onClick: (event: MouseEvent) =>
            (attrs as { onClick?: (event: MouseEvent) => unknown }).onClick?.(
              event,
            ),
          size: (props.size ??
            (attrs as { size?: string }).size ??
            "md") as string,
          variant: "ghost",
        },
        () => slots.default?.(),
      );

      if (!props.tooltip) return button;

      const tooltipArgs =
        typeof props.tooltip === "string"
          ? { content: props.tooltip }
          : props.tooltip;

      return h(
        Tooltip as ArkPart,
        { ...tooltipArgs, positioning: { placement: "right" } },
        () => button,
      );
    };
  },
});

export const MenuItem = withContext("li", {
  defaultProps: { "data-sidebar": "menu-item" },
  name: "MenuItem",
});

export const MenuSkeleton = defineComponent({
  inheritAttrs: false,
  name: "MenuSkeleton",
  props: {
    className: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
  },
  setup(props, { attrs, slots }) {
    const getSlots = useSidebarSlots();

    return () => {
      const variantSlots = getSlots();

      return h(
        "div",
        {
          ...attrs,
          class: cn(
            variantSlots.menuSkeleton(),
            props.className,
            (attrs as { class?: ClassValue }).class,
          ),
          "data-part": "menu-skeleton",
          "data-scope": "sidebar",
        },
        slots.default?.(),
      );
    };
  },
});

export const MenuSubItem = withContext("li", {
  defaultProps: { "data-sidebar": "menu-sub-item" },
  name: "MenuSubItem",
});

export const MenuSub = withContext("ul", {
  defaultProps: { "data-sidebar": "menu-sub" },
  name: "MenuSub",
});

export const MenuAction = defineComponent({
  inheritAttrs: false,
  name: "MenuAction",
  setup(_, { attrs, slots }) {
    const getSlots = useSidebarSlots();

    return () => {
      const variantSlots = getSlots();

      return h(
        "div",
        {
          ...attrs,
          class: cn(
            variantSlots.menuAction(),
            (attrs as { class?: ClassValue }).class,
          ),
          "data-part": "menu-action",
          "data-scope": "sidebar",
        },
        slots.default?.(),
      );
    };
  },
});

export const MenuBadge = withContext("div", {
  defaultProps: { "data-sidebar": "menu-badge" },
  name: "MenuBadge",
});

// #endregion

export const Sidebar = Object.assign(Root, {
  Content,
  Footer,
  Gap,
  Group,
  GroupAction,
  GroupContent,
  GroupLabel,
  Header,
  Input,
  Inset,
  Menu,
  MenuAction,
  MenuBadge,
  MenuButton,
  MenuItem,
  MenuSkeleton,
  MenuSub,
  MenuSubButton: MenuButton,
  MenuSubItem,
  Provider: SidebarProvider,
  Rail,
  Separator,
  Trigger,
});

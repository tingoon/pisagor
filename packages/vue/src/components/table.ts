import type { TableRootContract } from "@pisagor/contracts";
import { tableRecipe } from "@pisagor/recipes";
import { computed, defineComponent, h, type PropType } from "vue";
import { type ClassValue, createSlotContext } from "../internal";

// #region Slot recipe context
const { provideStyles: provideTableStyles, withContext } = createSlotContext({
  name: "Table",
  recipe: tableRecipe,
});
// #endregion

// #region Types
export interface TableProps extends TableRootContract {
  class?: unknown;
  /**
   * Whether the table rows are hoverable.
   *
   * @defaultValue true
   */
  isHoverable?: boolean;
  /**
   * The variant of the table.
   *
   * @defaultValue "plain"
   */
  variant?: "plain" | "striped";
}

type ArkPart = Parameters<typeof h>[0];
// #endregion

// #region Parts
const Root = defineComponent({
  inheritAttrs: false,
  name: "Root",
  props: {
    class: {
      default: undefined,
      type: [String, Object, Array] as PropType<ClassValue>,
    },
    isHoverable: { default: true, type: Boolean },
    recipe: {
      default: tableRecipe,
      type: Function as PropType<typeof tableRecipe>,
    },
    size: {
      default: "md",
      type: String as PropType<"sm" | "md" | "lg">,
    },
    variant: {
      default: "plain",
      type: String as PropType<TableProps["variant"]>,
    },
  },
  setup(props, { attrs, slots }) {
    const recipeSlots = computed(() => props.recipe({ size: props.size }));

    provideTableStyles({
      get slots() {
        return recipeSlots.value;
      },
      variants: {},
    });

    return () => {
      const variantSlots = recipeSlots.value;

      return h(
        "div" as ArkPart,
        {
          class: variantSlots.wrapper(),
          "data-part": "wrapper",
          "data-scope": "table",
        },
        () =>
          h(
            "table",
            {
              ...attrs,
              class: variantSlots.base({ class: props.class }),
              "data-hoverable": props.isHoverable ? "true" : undefined,
              "data-part": "root",
              "data-scope": "table",
              "data-variant": props.variant,
            },
            slots.default?.(),
          ),
      );
    };
  },
});

const Header = withContext("thead", { name: "Header" });

const Body = withContext("tbody", { name: "Body" });

const Footer = withContext("tfoot", { name: "Footer" });

const Row = withContext("tr", { name: "Row" });

const Head = withContext("th", { name: "Head" });

const Cell = withContext("td", { name: "Cell" });

const Caption = withContext("caption", { name: "Caption" });
// #endregion

export const Table = Object.assign(Root, {
  Body,
  Caption,
  Cell,
  Footer,
  Head,
  Header,
  Row,
});

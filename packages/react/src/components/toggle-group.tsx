import { ToggleGroup as ArkToggleGroup } from "@ark-ui/react/toggle-group";
import type {
  ToggleGroupPresetItem as BaseToggleGroupPresetItem,
  ToggleGroupRootContract,
  ToggleGroupContract,
} from "@pisagor/contracts";
import {
  buttonRecipe,
  toggleGroupRecipe,
  toggleRecipe,
} from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import type { ReactNode } from "react";
import { createContext, use, useMemo } from "react";
import { createSlotContext } from "../utils";
import type { ToggleProps } from "./toggle";

interface PresetItem extends Omit<BaseToggleGroupPresetItem, "content"> {
  content: ReactNode;
}

export interface ToggleGroupRootProps
  extends
    Omit<ArkToggleGroup.RootProps, "onValueChange">,
    ItemOptions,
    Omit<ToggleGroupRootContract, "items"> {
  onValueChange?: (value: string | string[]) => void;

  /**
   * Style recipe override.
   *
   * @defaultValue toggleGroupRecipe
   */
  recipe?: typeof toggleGroupRecipe;
}

// #region Anatomy
const {
  Context: ToggleGroupStylesContext,
  useSlots,
  useVariants,
} = createSlotContext({
  name: "ToggleGroup",
  recipe: toggleGroupRecipe,
});

export interface ItemOptions extends Pick<ToggleProps, "variant" | "size"> {
  /**
   * Gap between items.
   *
   * @defaultValue 0
   */
  spacing?: number;
}

const ItemOptionsContext = createContext<ItemOptions>({
  size: "md",
  spacing: 0,
  variant: "ghost",
});

function useToggleGroup() {
  const slots = useSlots();
  const variants = useVariants();
  const options = use(ItemOptionsContext);

  return { slots, variants, ...options };
}

function Root({
  orientation = "horizontal",
  size = "md",
  variant = "ghost",
  multiple = true,
  children,
  spacing = 0,
  onValueChange,
  recipe = toggleGroupRecipe,
  className,
  style,
  ...rest
}: ToggleGroupRootProps) {
  const slots = useMemo(() => recipe({ orientation }), [orientation, recipe]);

  return (
    <ToggleGroupStylesContext
      value={{ slots, variants: { orientation } as never }}
    >
      <ItemOptionsContext value={{ size, spacing, variant }}>
        <ArkToggleGroup.Root
          {...rest}
          className={slots.root({ className })}
          multiple={multiple}
          onValueChange={
            onValueChange
              ? (details) => onValueChange(details.value)
              : undefined
          }
          orientation={orientation}
          style={{
            ...style,
            "--gap": spacing,
          }}
        >
          {children}
        </ArkToggleGroup.Root>
      </ItemOptionsContext>
    </ToggleGroupStylesContext>
  );
}

/** Item; styled like `Toggle` from the group's `variant` / `size`. */
function Item({ className, ...rest }: ArkToggleGroup.ItemProps) {
  const { slots, variant, size, spacing } = useToggleGroup();

  return (
    <ArkToggleGroup.Item
      {...rest}
      className={cn(
        buttonRecipe({ clickEffect: false, variant }).base(),
        toggleRecipe({ size }),
        slots.item({ className }),
      )}
      data-spacing={spacing}
      data-variant={variant}
    />
  );
}
// #endregion

// #region Shorthand
export interface ToggleGroupProps
  extends
    Omit<ToggleGroupRootProps, "children" | "recipe">,
    ToggleGroupRootContract,
    ToggleGroupContract {
  items?: PresetItem[];
}

function ToggleGroupShorthand({ className, items, ...rest }: ToggleGroupProps) {
  return (
    <Root {...rest} className={className}>
      {items?.map((item) => (
        <Item disabled={item.disabled} key={item.value} value={item.value}>
          {item.content}
        </Item>
      ))}
    </Root>
  );
}
// #endregion

// #region Display Names
Root.displayName = "ToggleGroup.Root";
Item.displayName = "ToggleGroup.Item";
// #endregion

export const ToggleGroup = Object.assign(ToggleGroupShorthand, {
  Item,
  Root,
});

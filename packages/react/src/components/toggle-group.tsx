import { ToggleGroup as ArkToggleGroup } from "@ark-ui/react/toggle-group";
import type {
  ToggleGroupItemProps,
  ToggleGroupRootProps as ToggleGroupRootPrimitiveProps,
} from "@ark-ui/react/toggle-group";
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
import { createSlotContext } from "../internal";
import type { ToggleProps } from "./toggle";

// #region Context
const {
  Context: ToggleGroupStylesContext,
  useSlots,
  useVariants,
} = createSlotContext({
  name: "ToggleGroup",
  recipe: toggleGroupRecipe,
});

export interface ToggleGroupItemOptions extends Pick<
  ToggleProps,
  "variant" | "size"
> {
  /**
   * Gap between items.
   *
   * @defaultValue 0
   */
  spacing?: number;
}

const ToggleGroupItemOptionsContext = createContext<ToggleGroupItemOptions>({
  size: "md",
  spacing: 0,
  variant: "ghost",
});

function useToggleGroup() {
  const slots = useSlots();
  const variants = useVariants();
  const options = use(ToggleGroupItemOptionsContext);

  return { slots, variants, ...options };
}
// #endregion

// #region Types
interface ToggleGroupPresetItem extends Omit<
  BaseToggleGroupPresetItem,
  "content"
> {
  content: ReactNode;
}

export interface ToggleGroupRootProps
  extends
    Omit<ToggleGroupRootPrimitiveProps, "onValueChange">,
    ToggleGroupItemOptions,
    Omit<ToggleGroupRootContract, "items"> {
  onValueChange?: (value: string | string[]) => void;
}

export interface ToggleGroupProps
  extends
    Omit<ToggleGroupRootProps, "children" | "recipe">,
    ToggleGroupRootContract,
    ToggleGroupContract {
  items?: ToggleGroupPresetItem[];
}
// #endregion

// #region Anatomy
export function ToggleGroupRoot({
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
      <ToggleGroupItemOptionsContext value={{ size, spacing, variant }}>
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
      </ToggleGroupItemOptionsContext>
    </ToggleGroupStylesContext>
  );
}

/** Item; styled like `Toggle` from the group's `variant` / `size`. */
export function ToggleGroupItem({ className, ...rest }: ToggleGroupItemProps) {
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
export function ToggleGroupShorthand({
  classNames,
  className,
  items,
  ...rest
}: ToggleGroupProps) {
  return (
    <ToggleGroupRoot {...rest} className={cn(classNames?.root, className)}>
      {items?.map((item) => (
        <ToggleGroupItem
          className={classNames?.item}
          disabled={item.disabled}
          key={item.value}
          value={item.value}
        >
          {item.content}
        </ToggleGroupItem>
      ))}
    </ToggleGroupRoot>
  );
}
// #endregion

// #region Display Names
ToggleGroupRoot.displayName = "ToggleGroup.Root";
ToggleGroupItem.displayName = "ToggleGroup.Item";

// #endregion

export type { ToggleGroupItemProps } from "@ark-ui/react/toggle-group";

export const ToggleGroup = Object.assign(ToggleGroupShorthand, {
  Item: ToggleGroupItem,
  Root: ToggleGroupRoot,
});

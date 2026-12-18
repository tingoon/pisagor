---
root: false
targets:
  - "*"
description: "Shared component patterns — package layout, compound API, styling, a11y"
globs:
  - packages/react/src/**/*.tsx
  - apps/react/src/**/*.tsx
cursor:
  alwaysApply: false
---

# React Component Patterns

How to build shared UI components in `packages/react` (`@pisagor/react`). General React rules — [React Style Guide](../react.mdc).

**References:** [React Style Guide](../react.mdc), [Storybook](stories.mdc), [Component](component.mdc), [TypeScript Style Guide](../typescript.mdc). Package docs live in skills and these rules — there is no `packages/react/AGENTS.md`.

**Out of scope:** design tokens, brand palette, spacing taste, theme authoring (`@pisagor/tokens`). `tv()` recipe authoring lives in [`@pisagor/recipes`](../../../packages/recipes) — this file covers how components **consume** recipes. General React naming, props order, hooks, body order — [React Style Guide](../react.mdc).

---

## Package layout

Light components live under `src/components/`. Prefer a **flat single file** `src/components/<name>.tsx` (kebab-case → PascalCase export, e.g. `accordion.tsx` → `Accordion`). Use a **folder** only when the component is multi-file (extra modules, shared context, or sibling parts that need their own files).

**Heavy** modules live under `src/components/<name>/` like other components, with dedicated package exports only — not on the root barrel: `data-grid`, `data-table`, `phone-input`, `rich-text-editor`. Forms: `@pisagor/react-form`.

```text
# Typical (single-file)
src/components/<name>.tsx          # parts + Object.assign compound at bottom
src/components/index.ts            # root barrel: export * from "./<name>"

# Multi-file (folder only when needed)
src/components/<name>/
├── <name>.tsx
├── index.ts                       # re-export public surface
├── <name>.context.tsx             # thin non-style context (when present)
└── [optional splits]
```

Package source stays **story-free**. Stories live in `apps/react` (e.g. `apps/react/src/components/<name>.stories.tsx`).

### Slot recipe context (`createSlotContext`)

Public helper at `src/utils/create-slot-context.tsx`, re-exported from `@pisagor/react/utils`. Import from package utils (`../utils` / `../../utils` by depth, or `@pisagor/react/utils`).

```ts
import { Checkbox as ArkCheckbox } from "@ark-ui/react/checkbox";
import { createSlotContext } from "../utils";

// #region Anatomy
const {
  Context: FooStylesContext,
  useSlots,
  useVariants,
  withContext,
  withProvider,
} = createSlotContext({ name: "Foo", recipe: fooRecipe });

const Root = withProvider(ArkCheckbox.Root, "root");
const Control = withContext(ArkCheckbox.Control, "control");
const Label = withContext(ArkCheckbox.Label, "label");
// #endregion
```

- Factory options: `{ name, recipe }` — PascalCase `name` (kebab-cased for Ark v6 `data-{scope}-{part}`).
- Part arg: typed slot string (`"label"`) or `{ slot, defaultProps?, name?, part?, dataScope? }`. Prefer the string form when only the slot is needed (`withContext(host, "itemValue")`).
- **Slot ≡ component name:** the recipe `slot` string must be the camelCase of the anatomy `name` (`ItemValue` → `itemValue`, `Root` → `root`, `InlineCloseTrigger` → `inlineCloseTrigger`). Wrong: `slot: "value", name: "ItemValue"`. Do not abbreviate slots relative to the part name. When `part` (DOM `data-*` segment) must differ from the slot (e.g. Frame `Header` keeps `part: "panel-header"`), still keep `slot` aligned with `name`.
- Keep `useSlots` / `useClassNames` / `useVariants` unaliased when the module has a single recipe context. Alias only when two or more hooks share a file. Public re-exports can use `export { useSlots as useFoo }`.
- `#region Anatomy` holds `createSlotContext` **and** every `withProvider` / `withContext` part — Ark primitives **and** native hosts (`"div"`, `"button"`, `ark.*`). Do **not** use a separate `#region Context` for slot-recipe setup. Slot context still resolves classNames for non-Ark parts. Put closed/composed functions (e.g. `function Checkbox`) **below** Anatomy.
- `withProvider` / `withContext` infer props from the host (`ComponentProps<C>`). **No explicit type params** — `withContext(ArkCombobox.Control, "control")`, not `withContext<ComboboxControlProps>(…)`. Rare escapes (generic collection roots, `defaultProps` locking required props) use a trailing `as FunctionComponent<…>` cast. Variants / `recipe` / `classNames` already come from the factory — do **not** re-intersect `Ark.RootProps & FooRootContract` / `SlotRecipeRootProps`. Do **not** introduce `type FooRootProps = ComponentProps<typeof Root>` — shorthand uses `export interface FooProps extends ComponentProps<typeof Root>` (or `Omit<ComponentProps<typeof Root>, …>`); consumers use `ComponentProps<typeof Foo.Root>`.
- Ark: named imports with `Ark*` alias from subpaths — `import { Dialog as ArkDialog } from "@ark-ui/react/dialog"` (not the root barrel). Split `Portal`, `ark` / types, collections, locale, and hotkeys onto their subpaths.
- Hand-written roots that need dual providers: `<FooStylesContext value={{ slots, variants }}>` around the primitive (and a thin state context when needed).
- Thin **non-style** state uses `createContext` from package `utils` (or raw React `createContext`) — keep it separate from the slot-recipe Context.

### Context file (`<name>.context.tsx`)

Only for **foldered** multi-file components that need shared non-style state:

- Put value types, `createContext("Foo")<FooValue>()`, and consumer hooks in `<name>.context.tsx`.
- Provide with `<FooContext value={…}>` — not `<FooContext.Provider>` ([React Style Guide → Legacy patterns](../react.mdc)).
- Single-file components put `createSlotContext` in `#region Anatomy` (not a separate Context region). Thin non-style `createContext` state may stay in-file above Anatomy or in `<name>.context.tsx`.
- Do not move Ark/Zag `useXContext` / `XPrimitive.Context` into context files.
- Barrel hooks re-export from `./<name>.context` when that file exists.

### Public shared packages

- Flat `<name>.tsx` or a multi-file folder — both re-export from the root `@pisagor/react` barrel.
- Do **not** add `*.stories.tsx` under `packages/react` — [Storybook](stories.mdc).

### Storybook app (`apps/react`)

- Component and form stories live in `apps/react` (Storybook host), not in the package.
- Docs UI / local helpers may use a dedicated folder or a single file; `.stories.tsx` and `index.ts` are optional for non-catalog helpers.

### Cross-component imports

- Within package source, prefer **relative** imports between siblings (e.g. `../button`, `../input-group/input-group-core`).
- **Stories** use the public export map (`@pisagor/react`, heavy subpaths).
- For cyclic pairs, import the concrete module file, not the barrel `index.ts`.
- Import `{name}Recipe` / `{Name}VariantProps` from `@pisagor/recipes` — see [Styling](#styling). Do not call `tv()` or add `<name>.recipe.ts` shims.
- Shared visual props from `@pisagor/contracts` — see [Shared props](#shared-props-pisagorcontracts).
- Relative imports by depth: `../utils` / `../../utils`, `../internal/…` / `../../internal/…`, `../hooks`, siblings.
- Icons from `@phosphor-icons/react`.

### Shared props (`@pisagor/contracts`)

Framework-agnostic visual props live in [`@pisagor/contracts`](../../../packages/contracts). Recipe `tv()` stays in `@pisagor/recipes`; props re-exports the shared surface (`{Name}VariantProps`, optional `recipe`).

- Import: `import type { FooProps as BaseFooProps } from "@pisagor/contracts"`.
- Public `FooProps` **extends** `BaseFooProps` (plus Ark/DOM / framework-only fields). Do not re-declare `recipe` or variant fields already on the shared type.
- Framework packages own only framework-specific props (event names, slots, refs, `className`, `classNames`, sub-element bags).
- Template: [`button.tsx`](../../../packages/react/src/components/button.tsx).

---

## Public API

Choose **closed**, **compound**, or **compound + shorthand** per component.

| Model         | Use when                                     | Public API                                       | Barrel (`index.ts`)                             |
| ------------- | -------------------------------------------- | ------------------------------------------------ | ----------------------------------------------- |
| **Closed**    | Single props surface; no subpart composition | `Foo`                                            | `export * from "./foo"`                         |
| **Compound**  | Consumer composes subparts                   | `Foo.Root`, `Foo.Title`, …                       | `Object.assign(Root, { … })`                    |
| **Shorthand** | Repetitive composition wrapper               | `FooShorthand` or root preset (`items`, `title`) | Attached via `Object.assign` on compound barrel |

**Shorthand when:**

1. **Layout blocks** — fixed slots (title / description / action regions)
2. **Selection lists** — data → options UI (`items` on the root or shorthand)
3. **Modal headers** — single canonical path: `Foo.Header` with `title` / `description`

**Shorthand not needed:** structural layout compounds, freeform markup lists, leaf primitives.

### Do

**Compound:**

- Anatomy locals are **prefix-free**: `const Root = withProvider(…)`, `const Title = withContext(…)` — not `AlertRoot` / `AlertTitle`. Slot-qualified multi-word locals stay as slot names (`ItemTrigger`, `CloseTrigger`, `RootBase`) without the component prefix. Set `displayName`: root `"Foo.Root"` when a dedicated shorthand export exists, otherwise `"Foo"`; subparts `"Foo.Part"`. Put **every** `displayName` assignment in a single `#region Display Names` at the **end of the file** (after Parts / Shorthand / Closed) — one contiguous list so names can be reviewed together. Do not set `displayName` under each function or at the end of Parts / Shorthand / Closed. Closed single-export files skip Display Names — see [Closed](#do).
- Implement compound parts first; shorthand composes them — never the reverse.
- Export via `Object.assign(FooShorthand, { Root, Item, Trigger, … })` when shorthand exists; otherwise `Object.assign(Root, { … })` — at the **bottom of `<name>.tsx`** (flat) or in the folder `index.ts`. Prefer short object keys that match the locals (`{ Root, Title }`, not `{ Root: AlertRoot, Title: AlertTitle }`).
- Public surface is `Foo.Root` / `Foo.Part` only. Flat `FooPart` barrel re-exports are forbidden; do not ship a dual compound + flat surface.
- Detached presets (flat `FooField`) must attach on the namespace as `Foo.Field` (via `Object.assign` on the compound / shorthand object). No parallel flat compat export.
- Utils and hooks may remain named exports outside the namespace. Do not re-export `{name}Recipe` from the component barrel — consumers import recipes from `@pisagor/recipes`.
- `parameters.metadata.api` must match the real barrel surface (`compound` / `compound-shorthand` only when the barrel is a true `Foo.Root` / `Foo.Part` namespace).

**Shorthand:**

- Name dedicated shorthand `FooShorthand` (not `FooClosed`); attach via `Object.assign(FooShorthand, { Root, Title, … })`. Do **not** set `FooShorthand.displayName = "Foo"` — the public export is already `Foo` via `Object.assign`. Only set `displayName` on shorthand when it is a compound subpart (e.g. `Command.Shorthand`), not the assign root.
- Declare the shorthand props interface (`FooProps`, or `FooShorthandProps` when that is the parameter type) **immediately above** `FooShorthand`, inside `#region Shorthand` (or `#region Closed` when the compose function lives there). A root props type used only by that interface may sit directly above it.
- Type shorthand props as `extends ComponentProps<typeof Root>` (or `Omit<ComponentProps<typeof Root>, "children">`) — no `children` on the default export; no intermediate `FooRootProps` alias.
- Prefer `<Foo title="…" />` over `<Foo.Root><Foo.Title>…</Foo.Title></Foo.Root>` when preset props are enough.
- Composition uses `Foo.Root` only when flexibility is required (`asChild`, custom markup, slot order); never nest `Foo.Title` / `Foo.Description` under `<Foo>`.
- Root preset shorthand (`items`, `title`) on `Root` only when the pattern is thin and there is no dedicated `FooShorthand`.
- One canonical shorthand path per concern — do not duplicate on both `Root` and `Header` / `Content`.
- Do **not** destructure `classNames` in shorthand/closed compose when `...rest` already goes to the provider Root — leave it in `rest`. Do **not** wire parts with `className={classNames?.trigger}` / `classNames?.content` — `withContext` merges slot overrides from context. Hand-written markup under the provider that calls `slots.part(…)` should read overrides via `useClassNames()`. Only peel `classNames` when rest does **not** go to Root (e.g. input props spread onto a field) or when the bag must be transformed before forwarding.
- Shorthand slots passed to Ark `render` (former `asChild` hosts — `trigger`, `clearTrigger`, and similar) are typed as `ReactElement`, not `ReactNode`. Pass them as `render={trigger}` with no `as ReactElement` cast. Keep `ReactNode` when the slot is plain children/label content (e.g. Collapsible trigger label, ContextMenu trigger area).

**Closed:**

- Export a single function with convenience props and DOM sub-element `*Props` bags (content/behavior — not styling).
- **Closed multi-slot:** implement private Parts + `<name>.context.tsx` (`slots` from `@pisagor/recipes` `{name}Recipe`); compose in `#region Closed`. Do not export private parts from the barrel — only `Foo` / `FooProps`. Ark types used in public sub-element bags (`imageProps?: Omit<AvatarImageProps, …>`) **are** re-exported from the barrel (`export type { AvatarImageProps, AvatarFallbackProps } from "@ark-ui/react"`).
- Export via `export * from "./foo"` (shared package barrel only).
- Do **not** set `displayName` / `#region Display Names` for a single closed `export function Foo` — the function name is enough. Use Display Names only for compounds / shorthand / private parts that need `"Foo.Root"` / `"Foo.Part"` labels.
- Do **not** introduce a private `FooRootProps` alias when there is no `FooRoot` / compound part — put the primitive type on `FooProps` directly (`extends FooProps from Ark` / `ark.div` via `ComponentProps`, plus `FooVariantProps`).
- When the component adds **no** recipe, `data-*`, or behavior beyond Ark — re-export the Ark export directly (`export { Foo, type FooProps } from "@ark-ui/react"`). Do not wrap in a passthrough function.

**Barrel (both):**

- Re-export types, hooks, or `RootProvider` only when part of the public API.
- Prefer `ComponentProps<typeof Foo.Part>` for consumer typing of withProvider / withContext parts. Library-owned part props that **add** fields may still be exported.
- For Ark parts **inside** the module (bags / Omit bases), prefer Ark’s exported `*Props` over `ComponentProps<typeof Primitive.Part>`. Type `ark.*` hosts (only when `asChild` is needed) with `HTMLArkProps<"tag">`, or `ArkComponentProps<"tag">` from `../internal` when `ref` is forwarded — do not mix in `ComponentProps` / separate `PolymorphicProps` / `RefAttributes`. Type native hosts with `ComponentProps<"tag">` (React 19 includes `ref`).
- Pure Ark props: re-export from the **barrel** (`export type { FooRootProps } from "@ark-ui/react"`). Component modules import for signatures only — do not `export type { FooRootProps }` there. When the local name must extend/omit the Ark type of the same name, import as `FooRootProps as FooRootPrimitiveProps` (`{ArkName}PrimitiveProps`; value alias stays `Foo as FooPrimitive`).
- Do **not** add identity aliases (`type FooProps = FooRootPrimitiveProps` or empty `interface FooProps extends FooRootPrimitiveProps {}`). Import and use the Ark type directly. Rename aliases only when the public name differs (`ComboboxFieldInputProps = ComboboxInputPrimitiveProps`, `TreeViewItemTitleProps = TreeViewItemTextPrimitiveProps`).
- Barrel may alias for public names (`DatePickerRootProps as DatePickerProps`).

### Do not

- Do not ship two unrelated API models. Shorthand wraps compound — it is not a separate closed model.
- Dual API (compound + shorthand) is per-component only — not every component needs both.
- Do not use `<Foo>` as a composition root when `FooShorthand` is the default export — use `<Foo.Root>`.
- Do not pass `children` to shorthand exports for manual subpart layout.
- Do not fall back to `children` in shorthand (`description ?? children`, `title ?? children`).
- Do not keep placeholder `tv()` slots (`""`, `[]`) in `@pisagor/recipes` to generate `classNames` keys. Empty strings in `variants` / `compoundVariants` are fine (no extra classes for that option).
- Do not type wrappers with `ComponentProps<typeof Foo.Part>` when that part already exports `FooPartProps` / `FooCloseProps` (owner props). Do not rebuild withProvider root props as `Ark.RootProps & FooRootContract`.
- Do not re-export flat `FooPart` siblings from the barrel beside the `Foo.Root` / `Foo.Part` namespace.
- Do not leave a detached flat `FooField` export beside `Foo.Field`.

**Pattern guide:**

| Pattern                        | Use                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ |
| **Compound + headless**        | Prefix-free `Root` + subparts; headless primitive; `Object.assign` barrel                              |
| **Compound + shorthand**       | Compound = source of truth; `FooShorthand` or root preset for common cases                             |
| **Compound barrel**            | `Object.assign(Root, { Item, Trigger, … })` in `index.ts`                                              |
| **Closed + multi-slot recipe** | Single export; import multi-slot `{name}Recipe` from `@pisagor/recipes`; sub-element `classNames` bags |
| **Closed + behavior**          | Single export; convenience props; single-element or thin recipe from `@pisagor/recipes`                |
| **Closed + primitive wrapper** | Thin styled layer over one headless part                                                               |
| **Closed + Ark passthrough**   | No styling/behavior — `export { Foo, type FooProps } from "@ark-ui/react"` (no wrapper component)      |
| **Composition layer**          | Composes other package exports (e.g. `@pisagor/react`); no new primitive                               |

**Example:**

```ts
export const Foo = Object.assign(FooShorthand, {
  Root,
  Title,
  Description,
  Action,
});
```

```tsx
// Shorthand (default export) — not a composition root
<Foo title="Heads up!" description="…" />

// Composition — always Foo.Root
<Foo.Root>
  <Foo.Title>Heads up!</Foo.Title>
  <Foo.Description>…</Foo.Description>
</Foo.Root>
```

In `FooShorthand` (and similar layout compose returns), leave a **blank line between each top-level slot** sibling in JSX. Nested containers group their own children without extra spacing.

---

## File regions

Every `<name>.tsx` file uses `#region` blocks in this order. Skip regions that do not apply. Shorthand `FooProps` lives in Shorthand — there is no `#region Types`.

| Order | Region                                         | When                                                                                                                              |
| ----- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1     | `Anatomy`                                      | `createSlotContext` + `withProvider` / `withContext` slot wiring (and thin Root wrappers that need the provider binding in scope) |
| 2     | `Hooks`                                        | File-local hooks not exported from the root barrel                                                                                |
| 3     | `Component` / `Parts` / `Shorthand` / `Closed` | Hand-written compose beyond anatomy (file-local prop aliases for shorthand/`Omit` live next to that compose)                      |
| 4     | `Display Names`                                | All `displayName` assignments — last when needed (compound parts / labeled subparts). Skip for a single closed `Foo`.             |

Slot-recipe setup (`createSlotContext`) lives at the top of `#region Anatomy` in `<name>.tsx` (or under Anatomy in `<name>.context.tsx` when the foldered file owns the recipe context — see [Context file](#context-file-namecontexttsx)). Do **not** add a `#region Context` for slot recipes, and do **not** add a `#region Variants` — `tv()` recipes live in `@pisagor/recipes`.

### Do

- Use **`#region Anatomy`** for `createSlotContext` **and** `withProvider` / `withContext` declarations (including private `RootBase` + behavior wrappers).
- Use **`#region Component`** (singular) when the file exports **one** component function outside anatomy.
- Use **`#region Parts`** (plural) when the file exports **two or more** component functions outside anatomy.
- Use **`#region Shorthand`** when the file exports `FooShorthand` — place it **after** Anatomy / Parts, not inside them.
- Use **`#region Closed`** for closed multi-slot compose (`Foo` that wires private parts) — place it **after** Anatomy.
- Use **`#region Display Names`** when any export sets `displayName` — place it **last**, after Parts / Shorthand / Closed. Include every assignment in declaration order (parts only; skip assign-root shorthand — see [Shorthand](#do)). Spell the region exactly `Display Names` (with a space) — not `DisplayNames`. Skip the region for a single closed `export function Foo` (no `Foo.displayName = "Foo"`).
- Put content on the line **immediately after** `// #region …` — no blank line after the region marker.
- Put **`// #endregion` on the line immediately after** the region's last statement — no blank line before it.
- Put **one blank line between region blocks** — after `// #endregion`, before the next `// #region`.
- Follow [react.mdc → Component body order](../react.mdc) inside each component function.

### Do not

- Do not add a `#region Variants` or call `tv()` in component packages — own recipes in `@pisagor/recipes`.
- Do not add an `Exports` region — public API belongs in `index.ts`.
- Do not add empty `#region` / `#endregion` pairs — skip regions that have no content.
- Do not keep a second copy of `createSlotContext` under `src/internal/` — the public utils export is the SSOT.
- Do not add a `#region Types` — file-local prop aliases sit next to Shorthand / Closed; consumers type parts with `ComponentProps<typeof Foo.Part>`.
- Do not put the shorthand props interface anywhere but immediately above `FooShorthand` inside `#region Shorthand` or `#region Closed`.

---

## Types

Follow [React Style Guide](../react.mdc) for naming and [props field order](../react.mdc). On the public props interface, add **sub-element bags** after styling props.

### Do

- For withProvider roots: shorthand extends `ComponentProps<typeof Root>` (or `Omit<ComponentProps<typeof Root>, …>`) directly — no intermediate `FooRootProps` alias. Consumers use `ComponentProps<typeof Foo.Root>`. Do **not** define root props as `Ark.RootProps`, `Ark.RootProps & FooRootContract`, or `Pick<SlotRecipeRootProps, "classNames" | "recipe">`.
- For Ark parts used in bags / Omit bases **inside** the module, prefer Ark-exported part props (`DialogContentProps`, `HighlightProps`) over `ComponentProps<typeof Primitive.Part>`. For `ark.*` hosts (polymorphic only) use `HTMLArkProps<"div">`, or `ArkComponentProps<"div">` from `../internal` when `ref` is forwarded; for native tags use `ComponentProps<"div">` — never combine Ark and native prop types on the same host.
- Library-owned props (`Omit` / `extends` with extra fields / renamed aliases) stay in the component module and are re-exported from the barrel via `export type { FooProps } from "./foo"`.
- Do not invent passthrough aliases — if nothing is added beyond `withProvider`, use `ComponentProps<typeof Root>`.
- Ark `*Props` / `HTMLArkProps` are typically `ComponentPropsWithoutRef`. When a closed `ark.*` wrapper forwards `ref`, extend `ArkComponentProps<"tag">` instead of `HTMLArkProps` + `RefAttributes`. For Ark primitive wrappers (`FieldInputProps`, …), intersect `RefAttributes<Element>` when needed.
- Note Ark naming quirks (e.g. tabs compound uses `TabListProps` / `TabTriggerProps` / `TabContentProps`, not `TabsListProps`).
- Prefer `export interface FooProps extends ComponentProps<typeof Root>` (plus own members) over a separate `FooRootProps` alias. Keep `type` only for meaningful `Omit`/`Pick` transforms that are reused (e.g. generic collection roots), not for identity `ComponentProps` wrappers.
- Use `Omit<…>` when a convenience prop conflicts with DOM / Ark attributes (e.g. remapped `onValueChange`).
- Root visuals (`variants` / `recipe` / `classNames`) come from `SlotRecipeRootProps` via `withProvider` — not from re-intersecting `@pisagor/contracts` onto RootProps. Document library-owned defaults with TSDoc **`@defaultValue`** matching the recipe `defaultVariants` — see [TypeScript Style Guide](../typescript.mdc) (TSDoc only; do not use JSDoc-only `@default`).
- **Hand-rolled hosts (no `withProvider`):** `recipe` is **not** injected — declare `recipe?: typeof fooRecipe` (or `FooRecipeFn`) on the props type and default in the destructure / `splitProps` fallback: `recipe = separatorRecipe` / `local.recipe ?? separatorRecipe`. Same for closed singles (`Separator`, `Badge`, `Spinner`, …) and hand-written compound roots (`Frame.Root`, `Clipboard` root, `ActionBar` root).
- Type sub-element bags as `titleProps?: Omit<ComponentProps<typeof Title>, "children" | "className">` (or `ComponentProps<typeof Foo.Title>` when referring after the compound export). Do **not** introduce thin `FooTitleProps` / `FooDescriptionProps` / `FooActionProps` aliases that only wrap `ComponentProps`.

| `Omit` usage                                           | Valid                                                                                           | Invalid                                                                                                          |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Convenience prop conflicts with primitive prop         | `type SelectRootProps = Omit<SelectRootPrimitiveProps<Item>, "collection" \| "onValueChange">;` | `type SelectRootProps = SelectRootPrimitiveProps<Item>;` + re-declare `onValueChange` with a different signature |
| Sub-element prop bags keep ownership of render/styling | `contentProps?: Omit<TooltipContentProps, "children" \| "className">`                           | `contentProps?: TooltipContentProps` (allows overriding `children`/`className`)                                  |
| Preserve primitive contracts by default                | `type DialogBodyProps = ComponentProps<"div">`                                                  | `type DialogBodyProps = Omit<ComponentProps<"div">, "role">` without an explicit conflict                        |

### Do not

- Do not type Ark wrappers with `ComponentProps<typeof Primitive.Part>` when Ark exports `*Props` for that part.
- Do not route styling through `*Props` bags — use `classNames` on multi-slot components only; single-element components use `className`.
- Do not type `classNames` as `VariantClassNames<FooRecipeSlot> & { … }` — use `VariantClassNames` only.
- `titleProps` / `contentProps` on shorthand APIs: behavior escape-hatches only (`Omit<…, "children" | "className">`).

---

## Headless wrapper

Behavior lives in the headless primitive — the styled layer adds visuals only.

### Do

- Type each part per [Types](#types).
- Follow [react.mdc → Props order](../react.mdc) for JSX attribute order on each element. On **plain** nodes (`ark.div`, native tags) add `data-scope` / `data-part`; do **not** set them on machine-backed `<XPrimitive.Part>` nodes — Zag already emits them.
- Alias imports to avoid name clashes (`Accordion as AccordionPrimitive`).
- When a module import mixes **values and many types** (≥4 type specifiers), use a separate `import type { … }` from the same module instead of repeating inline `type` on each name. Keep inline `type` for small mixes (1–3 types), e.g. avatar.
- Use a factory element (`ark.div`) only when there is no headless part **and** `asChild` polymorphism is required. Otherwise use a native tag (`"div"` / `<div>`).
- Forward `asChild`, portal, `lazyMount`, and `unmountOnExit` unchanged on Ark machine parts and polymorphic `ark.*` hosts — keep Ark/Zag defaults; do not set library defaults for those presence props. Do not invent `asChild` on native layout hosts.

### Do not

- Do not reimplement keyboard handling, focus trap, or open/close logic.

---

## Styling

Recipes (`tv()`) are owned by **`@pisagor/recipes`**. Component packages import them; they do not call `tv()` or ship a `#region Variants`.

### Consuming recipes

- Import from the recipes barrel: `import { buttonRecipe, type ButtonVariantProps } from "@pisagor/recipes"`.
- Shared form-control shells: `import { formControlShellRecipe, … } from "@pisagor/recipes"`.
- Pass `surfaceVariant: useFormControlSurface()` into shell recipes so soft fills stay visible on muted Surface / Frame chrome. Do **not** auto-resolve primary/secondary shell `variant` from Surface.
- Prefer recipe-exported `{Name}VariantProps` / slot types over re-deriving `VariantProps<typeof …>` in the component when the recipe already exports them.
- Mirror recipe `defaultVariants` in destructuring defaults; document those props with TSDoc `@defaultValue`.
- **`cn()`:** one logical concern per string; `className` last.
- Use **semantic tokens** (`bg-muted`, `text-muted-foreground`).
- **Root** always accepts **`className`** — never `rootClassName`.
- **Single-element recipes** (top-level `base:`): merge with `cn(fooRecipe({ … }), className)` or `fooRecipe({ …, className })` — no `classNames` prop. The call returns a **string**, not `{ base() }`.
- **Multi-slot recipes** (`slots:`): `const slots = fooRecipe()` (or `fooRecipe({ … })`); merge via `slots.part({ className: classNames?.part })`; type **`classNames`** as `VariantClassNames<{Name}RecipeSlot>` (`base` is omitted — root styling is always `className`).
- **Root slot:** `slots.base({ className })` — never `classNames?.base`.
- **Shell + slot:** keep outer `cn` only for a separate shell recipe — `cn(shellRecipe(…), slots.part({ className: classNames?.part }))`.
- Prefer `slots.part({ className })` over `cn(slots.part(), className)`.
- Apply **motion & focus:** `motion-reduce:transition-none!`; `outline-hidden` + `focus-visible:ring-[3px] focus-visible:ring-ring/32`; style `disabled:`, `data-disabled:`, `aria-disabled:` consistently.
- On **plain** styled nodes, set **`data-scope="{name}"`** and **`data-part="{part}"`** (root uses `data-part="root"`). On machine-backed parts, omit both — Ark/Zag already emit `data-scope` / `data-part`. Never override those attributes on a primitive part (Zag queries the DOM through them).
- Mirror variant props on root when useful (`data-variant`, `data-size`, `data-shape`).

### Authoring recipes (`@pisagor/recipes`)

When adding or editing a recipe module (not in the component file):

- Export `{name}Recipe` via `tv()`; use `slots:` for multi-part DOM, top-level `base:` for a single element; set `defaultVariants`.
- **`base:`** — tv default key. Single-element recipes use top-level `base:`; multi-slot recipes name the primary element slot `base` (not `root`). Dedicated shared shells may still use names like `inputRootRecipe`.
- **`slots:`** — only parts with real default styles; every slot key must have non-empty **default** class strings.
- **Do not** add placeholder slots (`""`, `[]`) to generate `classNames` keys — remove the slot and override per [Override without a slot](#override-without-a-slot).
- **Empty variant entries are fine** — `variants.*.*: ""` / `[]` and empty class strings in `compoundVariants` mean “no extra classes for this option.” That is not a placeholder slot.
- When a multi-export file names list chrome, use part names (`list`, not `base`) — e.g. `tabsListRecipe` uses `slots.list`.
- Split `tv()` when reuse needs a shared root shell (`inputRootRecipe`) separate from optional slots (`inputRecipe.clearableRoot`).
- Export `{Name}VariantProps`, `{Name}Recipe`, and `{Name}RecipeSlot` beside the recipe. Type context `slots` as `{Name}Recipe`.

### Override without a slot

When a part has no recipe slot by design:

1. **Compound part** — pass `className` on `{Name}Part` directly.
2. **`asChild`** — merge classes onto the child element.
3. **Remove** erroneous empty slots from the recipe `tv()` — do not keep placeholders for typing.
4. **Do not** add `*Props.className` or per-part styling bags.

---

## Accessibility

- Keep ARIA and semantics from the headless primitive.
- Require an accessible name on icon-only controls (`aria-label` or visually hidden text).
- Set `data-state="loading"` / `aria-busy` on loading; disable pointer events.
- Support `aria-invalid` styling on inputs and triggers.

---

## Storybook

- Author `*.stories.tsx` in `apps/react` (not in `packages/react`). Follow [Storybook](stories.mdc) for story order, escape-hatch props, and sample data.
- Declare `subcomponents` on meta for compound components.

import { createListCollection } from "@ark-ui/solid";
import type {
  PhoneInputRootContract,
  PhoneInputContract,
} from "@pisagor/contracts";
import {
  type PhoneInputVariantProps,
  phoneInputRecipe,
} from "@pisagor/recipes";
import { cn } from "@pisagor/utils";
import {
  AsYouType,
  type CountryCode,
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
} from "libphonenumber-js";
import type { ComponentProps, JSX } from "solid-js";
import {
  createEffect,
  createMemo,
  createSignal,
  For,
  Show,
  splitProps,
} from "solid-js";
import { Portal } from "solid-js/web";
import {
  CaretUpDownIcon,
  CheckIcon,
  GlobeIcon,
  createSlotContext,
} from "../../internal";
import { Combobox, type ComboboxContentProps } from "../combobox";
import type { InputProps } from "../input";
import { InputGroup } from "../input-group";
import { useLocale } from "../provider/context";
import { PhoneInputContext, usePhoneInput } from "./phone-input.context";
import { phoneInputFlags } from "./phone-input-flags";

// #region Anatomy
const { Context } = createSlotContext({
  name: "PhoneInput",
  recipe: phoneInputRecipe,
});
// #endregion

type FormControlVariant = "primary" | "secondary";
export type Country = CountryCode;

interface CountrySelectOption {
  label: string;
  value: Country;
}

type PhoneInputContainerProps = ComponentProps<"div">;

function countryLabel(code: Country): string {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

function Container(props: PhoneInputContainerProps): JSX.Element {
  const [local, rest] = splitProps(props, ["class", "children"]);
  const ctx = usePhoneInput();

  return (
    <InputGroup
      {...rest}
      class={local.class}
      data-phone-input-root=""
      data-size={ctx.size}
      size={ctx.size}
      variant={ctx.variant}
    >
      {local.children}
    </InputGroup>
  );
}

function Flag(props: { country?: Country; countryName?: string }): JSX.Element {
  const ctx = usePhoneInput();
  const flagClass = () => ctx.slots.flag({ class: ctx.classNames?.flag });
  const emoji = () =>
    props.country ? phoneInputFlags[props.country] : undefined;

  return (
    <Show
      fallback={
        <GlobeIcon aria-hidden class={cn(ctx.slots.flagIcon(), flagClass())} />
      }
      when={emoji()}
    >
      {(flag) => (
        <span
          aria-label={props.countryName}
          class={cn(ctx.slots.flagEmoji(), flagClass())}
          data-phone-input-flag=""
          role="img"
        >
          {flag()}
        </span>
      )}
    </Show>
  );
}

function CountrySelect(props: {
  disabled?: boolean;
  readOnly?: boolean;
  value?: Country;
  options: CountrySelectOption[];
  onChange: (country?: Country) => void;
  onBlur?: () => void;
  onFocus?: () => void;
}): JSX.Element {
  const { m } = useLocale();
  const ctx = usePhoneInput();
  const items = createMemo(() =>
    props.options.map((option) => ({
      label: option.label,
      value: option.value,
    })),
  );
  const collection = createMemo(() => createListCollection({ items: items() }));
  const callingCode = () =>
    props.value ? getCountryCallingCode(props.value) : "";
  const isDisabled = () => props.disabled || props.readOnly;

  return (
    <Combobox.Root
      class={ctx.slots.countryRoot()}
      collection={collection()}
      disabled={isDisabled()}
      onValueChange={(details) => {
        props.onChange(details.value[0] as Country | undefined);
      }}
      positioning={{ sameWidth: false }}
      value={props.value ? [props.value] : []}
    >
      <InputGroup.Addon
        align="inline-start"
        class={ctx.slots.countryTrigger({
          class: ctx.classNames?.countryTrigger,
        })}
        data-phone-input-country-trigger=""
      >
        <Combobox.Control class={ctx.slots.countryControl()}>
          <Combobox.Trigger
            aria-label={m("phoneInput.selectCountry")}
            asChild={(triggerProps) => (
              <InputGroup.Button
                {...triggerProps({ class: ctx.slots.countrySelect() })}
                class={ctx.slots.countryButton()}
                disabled={isDisabled()}
                onBlur={props.onBlur}
                onFocus={props.onFocus}
                size="sm"
                type="button"
                variant="ghost"
              >
                <Show when={props.value}>
                  {(c) => <Flag country={c()} countryName={c()} />}
                </Show>
                <Show when={callingCode()}>
                  {(code) => <span>+{code()}</span>}
                </Show>
                <CaretUpDownIcon aria-hidden class={ctx.slots.countryCaret()} />
              </InputGroup.Button>
            )}
            disabled={isDisabled()}
          />
        </Combobox.Control>
      </InputGroup.Addon>
      <Portal>
        <Combobox.Positioner>
          <Combobox.Content
            {...ctx.popupProps}
            class={ctx.slots.popup({ class: ctx.classNames?.popup })}
          >
            <div class={ctx.slots.searchGroup()}>
              <InputGroup size={ctx.size}>
                <Combobox.Input
                  asChild={(inputProps) => (
                    <InputGroup.Input
                      {...inputProps()}
                      class={ctx.slots.search({
                        class: ctx.classNames?.search,
                      })}
                      placeholder={m("phoneInput.search")}
                    />
                  )}
                />
              </InputGroup>
            </div>
            <Combobox.List>
              <For each={items()}>
                {(item) => (
                  <Combobox.Item item={item}>
                    <Flag country={item.value} countryName={item.label} />
                    <span class={ctx.slots.itemLabel()}>{item.label}</span>
                    <span class={ctx.slots.itemCode()}>
                      +{getCountryCallingCode(item.value)}
                    </span>
                    <Combobox.ItemIndicator>
                      <CheckIcon />
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                )}
              </For>
            </Combobox.List>
            <Combobox.Empty>{m("phoneInput.empty")}</Combobox.Empty>
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  );
}

function Field(props: {
  value?: string;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  name?: string;
  id?: string;
  onBlur?: () => void;
  onFocus?: () => void;
  onInput?: (
    event: InputEvent & {
      currentTarget: HTMLInputElement;
      target: HTMLInputElement;
    },
  ) => void;
}): JSX.Element {
  const [local, rest] = splitProps(props, [
    "value",
    "disabled",
    "readOnly",
    "placeholder",
    "name",
    "id",
    "onBlur",
    "onFocus",
    "onInput",
  ]);
  const ctx = usePhoneInput();

  return (
    <InputGroup.Input
      {...rest}
      {...ctx.inputProps}
      aria-invalid={ctx.invalid || undefined}
      autocomplete={ctx.inputProps?.autocomplete ?? "tel"}
      class={ctx.slots.input({ class: ctx.classNames?.input })}
      disabled={local.disabled}
      id={local.id}
      name={local.name}
      onBlur={local.onBlur}
      onFocus={local.onFocus}
      onInput={local.onInput}
      placeholder={local.placeholder}
      readOnly={local.readOnly}
      size={ctx.size}
      type="tel"
      value={local.value ?? ""}
    />
  );
}

function resolveCountry(value: string | undefined, fallback: Country): Country {
  if (!value) return fallback;
  const parsed = parsePhoneNumberFromString(value);

  return (parsed?.country as Country | undefined) ?? fallback;
}

function formatNational(value: string | undefined, country: Country): string {
  if (!value) return "";
  const parsed = parsePhoneNumberFromString(value);
  if (parsed) {
    try {
      return parsed.formatNational();
    } catch {
      return parsed.nationalNumber;
    }
  }

  return new AsYouType(country).input(value);
}

export interface PhoneInputProps
  extends PhoneInputRootContract, PhoneInputContract {
  variant?: FormControlVariant;
  defaultCountry?: Country;
  invalid?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  onFocus?: () => void;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  name?: string;
  id?: string;
  class?: string;
  inputProps?: Omit<
    InputProps,
    "class" | "onChange" | "onBlur" | "size" | "type" | "value"
  >;
  popupProps?: Omit<ComboboxContentProps, "class" | "children">;

  /**
   * Style recipe override.
   *
   * @defaultValue phoneInputRecipe
   */
  recipe?: typeof phoneInputRecipe;
}

function PhoneInputShorthand(props: PhoneInputProps): JSX.Element {
  const [local] = splitProps(props, [
    "size",
    "variant",
    "defaultCountry",
    "disabled",
    "invalid",
    "value",
    "inputProps",
    "popupProps",
    "onChange",
    "onBlur",
    "onFocus",
    "recipe",
    "class",
    "classNames",
    "readOnly",
    "placeholder",
    "name",
    "id",
  ]);

  const size = () => local.size ?? "md";
  const recipe = () => local.recipe ?? phoneInputRecipe;
  const slots = createMemo(() => recipe()({ size: size() }));
  const defaultCountry = () => local.defaultCountry ?? ("US" as Country);

  const [internalCountry, setInternalCountry] = createSignal<Country>(
    resolveCountry(local.value, defaultCountry()),
  );
  const [display, setDisplay] = createSignal(
    formatNational(local.value, internalCountry()),
  );

  const country = createMemo(() => {
    if (local.value !== undefined) {
      return resolveCountry(local.value, internalCountry());
    }

    return internalCountry();
  });

  createEffect(() => {
    if (local.value !== undefined) {
      const nextCountry = resolveCountry(local.value, defaultCountry());
      setInternalCountry(nextCountry);
      setDisplay(formatNational(local.value, nextCountry));
    }
  });

  const options = createMemo<CountrySelectOption[]>(() =>
    getCountries()
      .map((code) => ({ label: countryLabel(code), value: code }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  );

  const emitValue = (nextDisplay: string, nextCountry: Country) => {
    const formatter = new AsYouType(nextCountry);
    const formatted = formatter.input(nextDisplay);
    setDisplay(formatted);
    const number = formatter.getNumber();
    const e164 =
      number?.number ??
      (formatted
        ? `+${getCountryCallingCode(nextCountry)}${formatted.replace(/\D/g, "")}`
        : "");
    local.onChange?.(
      number?.format("E.164") ?? (e164.startsWith("+") ? e164 : ""),
    );
  };

  const contextValue = createMemo(() => ({
    classNames: local.classNames,
    inputProps: local.inputProps,
    invalid: local.invalid,
    popupProps: local.popupProps,
    size: size() as NonNullable<PhoneInputVariantProps["size"]>,
    slots: slots(),
    variant: local.variant,
  }));

  return (
    <Context
      value={{
        get slots() {
          return slots();
        },
        get variants() {
          return { size: size() } as never;
        },
      }}
    >
      <PhoneInputContext value={contextValue()}>
        <Container
          class={local.class}
          data-disabled={local.disabled || undefined}
        >
          <CountrySelect
            disabled={local.disabled}
            onBlur={local.onBlur}
            onChange={(next) => {
              const code = next ?? defaultCountry();
              setInternalCountry(code);
              emitValue(display(), code);
            }}
            onFocus={local.onFocus}
            options={options()}
            readOnly={local.readOnly}
            value={country()}
          />
          <Field
            disabled={local.disabled}
            id={local.id}
            name={local.name}
            onBlur={local.onBlur}
            onFocus={local.onFocus}
            onInput={(event) => {
              emitValue(event.currentTarget.value, country());
            }}
            placeholder={local.placeholder}
            readOnly={local.readOnly}
            value={display()}
          />
        </Container>
      </PhoneInputContext>
    </Context>
  );
}

export const PhoneInput = Object.assign(PhoneInputShorthand, {
  Container,
  CountrySelect,
  Field,
  Flag,
});

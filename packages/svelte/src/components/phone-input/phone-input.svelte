<script lang="ts">
  import { createListCollection, Portal } from "@ark-ui/svelte";
  import type {
    PhoneInputContract,
    PhoneInputRootContract,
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
  import { CaretUpDownIcon, CheckIcon, GlobeIcon } from "phosphor-svelte";
  import { type ComponentProps, untrack } from "svelte";
  import type { ClassValue } from "svelte/elements";
  import { Combobox } from "../combobox";
  import type ComboboxContent from "../combobox/combobox-content.svelte";
  import type Input from "../input/input.svelte";
  import { InputGroup } from "../input-group";
  import { useLocale } from "../provider/context";
  import { setPhoneInputContext } from "./phone-input.context";
  import { phoneInputFlags } from "./phone-input-flags";

  const { m } = useLocale();

  type FormControlVariant = "primary" | "secondary";
  type Country = CountryCode;
  type Props = {
    class?: ClassValue;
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
    inputProps?: Omit<
      ComponentProps<typeof Input>,
      "class" | "onChange" | "onBlur" | "size" | "type" | "value"
    >;
    popupProps?: Omit<
      ComponentProps<typeof ComboboxContent>,
      "class" | "children"
    >;
  } & PhoneInputRootContract &
    PhoneInputContract & {
      recipe?: typeof phoneInputRecipe;
    };

  let {
    size = "md",
    variant,
    defaultCountry = "US" as Country,
    disabled,
    invalid,
    value = undefined,
    inputProps,
    popupProps,
    onChange,
    onBlur,
    onFocus,
    recipe = phoneInputRecipe,
    class: className,
    classNames,
    readOnly,
    placeholder,
    name,
    id,
  }: Props = $props();

  const slots = $derived(recipe({ size }));

  let internalCountry = $state<Country>("US" as Country);
  let display = $state("");

  // Initialize uncontrolled display/country once from props.
  internalCountry = untrack(() => resolveCountry(value, defaultCountry));
  display = untrack(() => formatNational(value, internalCountry));

  const country = $derived(
    value !== undefined
      ? resolveCountry(value, internalCountry)
      : internalCountry,
  );

  $effect(() => {
    if (value !== undefined) {
      const nextCountry = resolveCountry(value, defaultCountry);
      internalCountry = nextCountry;
      display = formatNational(value, nextCountry);
    }
  });

  const options = $derived(
    getCountries()
      .map((code) => ({ label: countryLabel(code), value: code as Country }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  );

  const collection = $derived(createListCollection({ items: options }));
  const callingCode = $derived(country ? getCountryCallingCode(country) : "");
  const isDisabled = $derived(Boolean(disabled || readOnly));

  setPhoneInputContext({
    get classNames() {
      return classNames;
    },
    get inputProps() {
      return inputProps;
    },
    get invalid() {
      return invalid;
    },
    get popupProps() {
      return popupProps;
    },
    get size() {
      return size as NonNullable<PhoneInputVariantProps["size"]>;
    },
    get slots() {
      return slots;
    },
    get variant() {
      return variant;
    },
  });

  function countryLabel(code: Country): string {
    try {
      return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
    } catch {
      return code;
    }
  }

  function resolveCountry(val: string | undefined, fallback: Country): Country {
    if (!val) return fallback;
    const parsed = parsePhoneNumberFromString(val);

    return (parsed?.country as Country | undefined) ?? fallback;
  }

  function formatNational(
    val: string | undefined,
    nextCountry: Country,
  ): string {
    if (!val) return "";
    const parsed = parsePhoneNumberFromString(val);
    if (parsed) {
      try {
        return parsed.formatNational();
      } catch {
        return parsed.nationalNumber;
      }
    }

    return new AsYouType(nextCountry).input(val);
  }

  function emitValue(nextDisplay: string, nextCountry: Country) {
    const formatter = new AsYouType(nextCountry);
    const formatted = formatter.input(nextDisplay);
    display = formatted;
    const number = formatter.getNumber();
    const e164 =
      number?.number ??
      (formatted
        ? `+${getCountryCallingCode(nextCountry)}${formatted.replace(/\D/g, "")}`
        : "");
    onChange?.(number?.format("E.164") ?? (e164.startsWith("+") ? e164 : ""));
  }

  function handleCountryChange(details: { value: string[] }) {
    const code = (details.value[0] as Country | undefined) ?? defaultCountry;
    internalCountry = code;
    emitValue(display, code);
  }
</script>

<InputGroup
  class={className}
  data-disabled={disabled || undefined}
  data-phone-input-root=""
  data-size={size}
  {size}
  {variant}
>
  <Combobox.Root
    class={slots.countryRoot()}
    {collection}
    disabled={isDisabled}
    onValueChange={handleCountryChange}
    positioning={{ sameWidth: false }}
    value={country ? [country] : []}
  >
    <InputGroup.Addon
      align="inline-start"
      class={slots.countryTrigger({ class: classNames?.countryTrigger })}
      data-phone-input-country-trigger=""
    >
      <Combobox.Control class={slots.countryControl()}>
        <Combobox.Trigger
          aria-label={m("phoneInput.selectCountry")}
          disabled={isDisabled}
          onblur={onBlur}
          onfocus={onFocus}
        >
          {#snippet asChild(props)}
            <InputGroup.Button
              {...props({ class: slots.countrySelect() })}
              class={slots.countryButton()}
              disabled={isDisabled}
              size="sm"
              type="button"
              variant="ghost"
            >
              {#if country}
                {#if phoneInputFlags[country]}
                  <span
                    aria-label={country}
                    class={cn(
                      slots.flagEmoji(),
                      slots.flag({ class: classNames?.flag }),
                    )}
                    role="img"
                  >
                    {phoneInputFlags[country]}
                  </span>
                {:else}
                  <GlobeIcon
                    aria-hidden
                    class={cn(
                      slots.flagIcon(),
                      slots.flag({ class: classNames?.flag }),
                    )}
                  />
                {/if}
              {/if}
              {#if callingCode}
                <span>+{callingCode}</span>
              {/if}
              <CaretUpDownIcon aria-hidden class={slots.countryCaret()} />
            </InputGroup.Button>
          {/snippet}
        </Combobox.Trigger>
      </Combobox.Control>
    </InputGroup.Addon>
    <Portal>
      <Combobox.Positioner>
        <Combobox.Content
          {...popupProps}
          class={slots.popup({ class: classNames?.popup })}
        >
          <div class={slots.searchGroup()}>
            <InputGroup {size}>
              <Combobox.Input>
                {#snippet asChild(props)}
                  <InputGroup.Input
                    {...props()}
                    class={slots.search({ class: classNames?.search })}
                    placeholder={m("phoneInput.search")}
                  />
                {/snippet}
              </Combobox.Input>
            </InputGroup>
          </div>
          <Combobox.List>
            {#each options as item (item.value)}
              <Combobox.Item {item}>
                {#if phoneInputFlags[item.value]}
                  <span
                    aria-label={item.label}
                    class={cn(slots.flagEmoji(), slots.flag())}
                    role="img"
                  >
                    {phoneInputFlags[item.value]}
                  </span>
                {:else}
                  <GlobeIcon
                    aria-hidden
                    class={cn(slots.flagIcon(), slots.flag())}
                  />
                {/if}
                <span class={slots.itemLabel()}>{item.label}</span>
                <span class={slots.itemCode()}
                  >+{getCountryCallingCode(item.value)}</span
                >
                <Combobox.ItemIndicator>
                  <CheckIcon />
                </Combobox.ItemIndicator>
              </Combobox.Item>
            {/each}
          </Combobox.List>
          <Combobox.Empty
            >No country found. Try a different search.</Combobox.Empty
          >
        </Combobox.Content>
      </Combobox.Positioner>
    </Portal>
  </Combobox.Root>

  <InputGroup.Input
    {...inputProps}
    aria-invalid={invalid || undefined}
    autocomplete={inputProps?.autocomplete ?? "tel"}
    class={slots.input({ class: classNames?.input })}
    {disabled}
    {id}
    {name}
    onblur={onBlur}
    onfocus={onFocus}
    oninput={(event) => emitValue(event.currentTarget.value, country)}
    {placeholder}
    readonly={readOnly}
    {size}
    type="tel"
    value={display}
  />
</InputGroup>

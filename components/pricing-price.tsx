"use client";

import { useState } from "react";
import type { BillingOption, PricingTier } from "@/lib/content";

/* Price row shared by the pricing page and vertical pricing tables.
   Tiers with `billing` get a segmented control in the same gray-track style
   as the segment switcher. The first option is selected by default. */

function BillingToggle({
  plan,
  options,
  activeKey,
  onChange,
}: {
  plan: string;
  options: BillingOption[];
  activeKey: string;
  onChange: (key: string) => void;
}) {
  return (
    <div
      role="group"
      aria-label={`${plan} billing`}
      className="mt-4 grid w-full grid-cols-2 gap-1 rounded-lg bg-[#f3f4f6] p-1"
    >
      {options.map((option) => {
        const selected = option.key === activeKey;
        return (
          <button
            key={option.key}
            type="button"
            aria-pressed={selected}
            aria-label={`${option.label}, ${option.note}`}
            onClick={() => onChange(option.key)}
            className={`rounded-md px-2 py-1.5 text-center transition-colors duration-200 ${
              selected
                ? "bg-bg text-ink shadow-[var(--shadow-card)]"
                : "text-muted hover:text-ink"
            }`}
          >
            <span className="block text-xs font-semibold leading-tight">
              {option.label}
            </span>
            <span
              className={`mt-0.5 block whitespace-nowrap text-[11px] font-medium leading-tight ${
                selected ? "text-accent-alt-strong" : "text-muted"
              }`}
            >
              {option.note}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function PriceRow({
  price,
  cadence,
  priceClassName,
}: {
  price: string;
  cadence?: string;
  priceClassName: string;
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-1.5">
      <span className={`text-3xl font-semibold tracking-[-1px] ${priceClassName}`}>
        {price}
      </span>
      {cadence && <span className="text-sm text-faint">{cadence}</span>}
    </div>
  );
}

export function PricingPrice({
  tier,
  priceClassName = "text-ink",
}: {
  tier: PricingTier;
  priceClassName?: string;
}) {
  const options = tier.billing;
  const [activeKey, setActiveKey] = useState(options?.[0]?.key ?? "");

  if (!options || options.length < 2) {
    return (
      <div className="mt-4">
        <PriceRow
          price={tier.price}
          cadence={tier.cadence}
          priceClassName={priceClassName}
        />
      </div>
    );
  }

  const selected = options.find((option) => option.key === activeKey) ?? options[0];

  return (
    <div>
      <BillingToggle
        plan={tier.plan}
        options={options}
        activeKey={selected.key}
        onChange={setActiveKey}
      />
      <div className="mt-3" aria-live="polite">
        <PriceRow
          price={selected.price}
          cadence={selected.cadence}
          priceClassName={priceClassName}
        />
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

import { createSettleTracker } from "@/lib/analytics";
import { TERMS, monthlyPayment } from "@/lib/finance";
import { site } from "@/lib/site";
import { formatCurrency } from "@/lib/utils";
import { buttonClass } from "@/components/ui/primitives";

const MIN = 2_500;
const MAX = site.stats.maxConsumerLoan;

/**
 * The homepage payment estimator.
 *
 * This is the argument the business makes, made interactive: a buyer staring at
 * a $40,000 total walks away, and a buyer looking at a monthly payment signs. A
 * visitor who drags this slider has understood the entire product without
 * reading a word of the pitch, which is the point.
 *
 * The APR and the term are on screen next to the payment rather than buried in
 * a footnote. Once an advertisement states a payment amount, Regulation Z
 * requires the rate and terms to appear with it.
 */
export function HeroPaymentEstimator() {
  const [amount, setAmount] = useState(40_000);
  const [term, setTerm] = useState<number>(36);

  const apr = site.representativeApr;

  const payment = useMemo(
    () => monthlyPayment(amount, apr, term),
    [amount, apr, term],
  );

  // One event per interaction rather than one per pixel of drag.
  const trackUse = useMemo(
    () => createSettleTracker("calculator_use"),
    [],
  );

  const progress = ((amount - MIN) / (MAX - MIN)) * 100;

  return (
    <div className="w-full max-w-lg bg-void/80 p-6 backdrop-blur-md sm:p-9">
      <span className="block h-0.5 w-16 bg-accent" aria-hidden="true" />

      <p className="label mt-5 text-steel sm:mt-6">Estimate a customer payment</p>

      {/* ------------------------------------------------------ Job size --- */}
      <div className="mt-7 sm:mt-8">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="hero-amount" className="text-sm text-mist">
            Job size
          </label>
          <span className="font-display text-2xl font-extrabold tabular-nums tracking-[-0.03em] text-white">
            {formatCurrency(amount)}
          </span>
        </div>

        <input
          id="hero-amount"
          type="range"
          min={MIN}
          max={MAX}
          step={500}
          value={amount}
          onChange={(event) => {
            const next = Number(event.target.value);
            setAmount(next);
            trackUse({ calculator: "hero_payment", amount: next, term });
          }}
          style={{ "--progress": `${progress}%` } as React.CSSProperties}
          className="range-accent mt-4 w-full"
        />

        <div className="label mt-2 flex justify-between text-[0.6rem] text-steel">
          <span>{formatCurrency(MIN)}</span>
          <span>{formatCurrency(MAX)}</span>
        </div>
      </div>

      {/* ---------------------------------------------------------- Term --- */}
      <fieldset className="mt-7">
        <legend className="text-sm text-mist">Term</legend>
        {/* Fixed three-column grid rather than flex-wrap: six terms then make
            two even rows instead of leaving one button stranded on its own. */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {TERMS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={term === option}
              onClick={() => {
                setTerm(option);
                trackUse({ calculator: "hero_payment", amount, term: option });
              }}
              className={
                term === option
                  ? "h-10 border border-accent bg-accent text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-void"
                  : "h-10 border border-white/20 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-mist transition-colors hover:border-accent hover:text-accent"
              }
            >
              {option} mo
            </button>
          ))}
        </div>
      </fieldset>

      {/* ------------------------------------------------------- Results --- */}
      <div className="mt-8 border-t hairline-dark pt-6 sm:mt-9 sm:pt-7">
        <p className="label text-steel">Their monthly payment</p>
        <p className="mt-3 font-display text-[clamp(2.6rem,7vw,3.75rem)] font-extrabold leading-none tabular-nums tracking-[-0.05em] text-accent">
          {formatCurrency(payment)}
          <span className="ml-2 font-sans text-base font-semibold tracking-normal text-steel">
            /mo
          </span>
        </p>
        <p className="mt-3 text-sm text-steel">
          At {apr}% APR over {term} months. Estimate only.
        </p>

        <div className="mt-7 border-t hairline-dark pt-6">
          <p className="label text-steel">You are paid</p>
          <p className="mt-2.5 text-lg leading-snug text-white">
            <span className="font-display font-extrabold tabular-nums tracking-[-0.03em]">
              {formatCurrency(amount)}
            </span>{" "}
            in full, within 24 hours.
          </p>
        </div>
      </div>

      <a
        href="#get-started"
        className={buttonClass({
          variant: "accent",
          size: "md",
          className: "mt-8 w-full",
        })}
      >
        Offer this to customers <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

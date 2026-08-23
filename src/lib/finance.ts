/**
 * Shared payment math.
 *
 * Both the hero slider and the resources calculators read from here so a single
 * formula backs every number the site puts in front of a visitor. Nothing here
 * invents a rate: the representative APR lives in site.ts as one editable value
 * and is displayed alongside every payment we show.
 */

/**
 * Standard amortising payment. Returns the level monthly payment for a loan of
 * `principal` at `annualRate` (as a percentage) over `months`.
 */
export function monthlyPayment(
  principal: number,
  annualRate: number,
  months: number,
) {
  if (principal <= 0 || months <= 0) return 0;

  const monthlyRate = annualRate / 100 / 12;
  // A zero-interest promotional term is just the principal split evenly.
  if (monthlyRate === 0) return principal / months;

  return (
    (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))
  );
}

/** Total paid across the life of the loan, used for the finance-charge line. */
export function totalOfPayments(
  principal: number,
  annualRate: number,
  months: number,
) {
  return monthlyPayment(principal, annualRate, months) * months;
}

/** The terms the lender network actually runs, in months. */
export const TERMS = [12, 24, 36, 48, 60, 84] as const;

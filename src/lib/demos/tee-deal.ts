// src/lib/demos/tee-deal.ts
// The maths behind the Solaha tee deal demo. Pure functions, no Svelte, so
// the logic can be read (and tested) on its own.
//
// The published deal: 1 tee for ₦16,000, 5 for ₦70,000, 10 for ₦130,000.
//
// WHY dynamic programming and not "take as many 10s as you can, then 5s":
// The greedy way gives the right answer for these three prices, but only by
// luck of the numbers. Change one price and greedy can quietly overcharge.
// The DP below tries every way to make up the quantity and keeps the
// cheapest, so it stays correct whatever the prices are. With quantities
// capped at 50 it does at most 50 x 3 steps, which costs nothing.
//
// WHY prices in whole naira (integers):
// No decimals means no rounding errors. Same rule as kobo on AnnyBest.

export type Bundle = { size: number; price: number };

export const BUNDLES: Bundle[] = [
  { size: 1, price: 16_000 },
  { size: 5, price: 70_000 },
  { size: 10, price: 130_000 }
];

/** The highest quantity the demo accepts. Keeps the input sane. */
export const MAX_TEES = 50;

export type Quote = {
  quantity: number;
  total: number;
  /** How many of each bundle make up the cheapest total. */
  parts: { bundle: Bundle; count: number }[];
  /** What the same tees cost bought one at a time, to show the saving. */
  singlesTotal: number;
};

/**
 * Cheapest way to buy exactly `quantity` tees.
 * best[n] holds the lowest total for n tees, built up from 0.
 * pick[n] remembers which bundle got us there, so we can walk back and
 * list the bundles used.
 */
export function quote(quantity: number): Quote {
  const n = Math.max(1, Math.min(MAX_TEES, Math.floor(quantity)));
  const best: number[] = [0];
  const pick: number[] = [-1];

  for (let q = 1; q <= n; q++) {
    best[q] = Infinity;
    BUNDLES.forEach((b, i) => {
      if (b.size <= q && best[q - b.size] + b.price < best[q]) {
        best[q] = best[q - b.size] + b.price;
        pick[q] = i;
      }
    });
  }

  // Walk back from n to 0, counting which bundles were chosen.
  const counts = BUNDLES.map(() => 0);
  for (let q = n; q > 0; q -= BUNDLES[pick[q]].size) counts[pick[q]]++;

  return {
    quantity: n,
    total: best[n],
    parts: BUNDLES.map((bundle, i) => ({ bundle, count: counts[i] })).filter((p) => p.count > 0).reverse(),
    singlesTotal: n * BUNDLES[0].price
  };
}

/**
 * Sometimes buying MORE costs LESS. Nine tees cost ₦134,000 (one 5-pack and
 * four singles), but ten cost ₦130,000. This finds the smallest larger
 * quantity that is cheaper, so the demo can point it out. Returns null when
 * there is none within MAX_TEES.
 */
export function cheaperAt(quantity: number): Quote | null {
  const current = quote(quantity);
  for (let q = current.quantity + 1; q <= MAX_TEES; q++) {
    const next = quote(q);
    if (next.total < current.total) return next;
  }
  return null;
}

/** ₦16,000 style formatting. en-NG puts the commas where Nigerians expect. */
export function naira(amount: number): string {
  return '₦' + amount.toLocaleString('en-NG');
}

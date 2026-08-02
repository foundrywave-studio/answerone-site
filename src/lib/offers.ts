// Offer variants for the trial test (W1-D03).
//
// Assignment is FIXED AT BUILD TIME, per vertical — deliberately not randomized
// client-side. This site is a static export whose primary goal is citation by
// answer engines, and a crawler only ever sees the statically rendered HTML.
// Client-side randomization would mean every LLM quotes whichever arm happened
// to be the default, making the test invisible to the channel that matters.
// Offers run 30–90 days, so a build-time assignment comfortably outlives any
// deploy cadence.
//
// Tradeoff, accepted knowingly: offer-effect is confounded with industry-effect
// until assignments are rotated in a later wave.

export type OfferVariant = 'OFFER_1_WEEK' | 'OFFER_30_DAY' | 'OFFER_CONTROL_NONE';

export interface OfferCopy {
  /** Form heading. */
  heading: string;
  /** Sub-line under the heading. */
  subhead: string;
  /** Post-submit confirmation line. */
  confirmation: string;
  /** Short label for CTA bands. Empty string on the control arm. */
  ctaLabel: string;
}

export const OFFERS: Record<OfferVariant, OfferCopy> = {
  OFFER_1_WEEK: {
    heading: 'Start Your Free Week in 60 Seconds.',
    subhead: 'No credit card required for your free week of live answering.',
    confirmation:
      'A member of our team will reach out within 1 business hour to get your free week started.',
    ctaLabel: 'Start Your Free Week',
  },
  OFFER_30_DAY: {
    heading: 'Start Your Free 30 Days in 60 Seconds.',
    subhead: 'No credit card required for your free 30-day trial.',
    confirmation:
      'A member of our team will reach out within 1 business hour to get your free 30 days started.',
    ctaLabel: 'Start Your Free 30 Days',
  },
  OFFER_CONTROL_NONE: {
    heading: 'Talk to a Real Person in 60 Seconds.',
    subhead: 'Tell us how you want calls handled and we will build your script.',
    confirmation:
      'A member of our team will reach out within 1 business hour to get you set up.',
    ctaLabel: 'Get Started',
  },
};

/** Interim default until the test assignments are finalized (W1-D03). */
export const DEFAULT_OFFER: OfferVariant = 'OFFER_30_DAY';

/**
 * Fixed per-vertical assignment. Keyed by the vertical slug under
 * /answering-service/. Anything not listed falls back to DEFAULT_OFFER.
 *
 * These assignments are a starting point, not a marketing decision that has
 * been signed off — changing an arm is a one-line edit here.
 */
export const VERTICAL_OFFERS: Record<string, OfferVariant> = {
  'law-firms': 'OFFER_30_DAY',
  'property-management': 'OFFER_30_DAY',
  'hvac-home-services': 'OFFER_1_WEEK',
  'heating-oil-burner-service': 'OFFER_1_WEEK',
  'medical-dental': 'OFFER_CONTROL_NONE',
};

export function getOfferForVertical(slug: string): OfferVariant {
  return VERTICAL_OFFERS[slug] ?? DEFAULT_OFFER;
}

// The single live free-trial offer — the source of truth for it.
//
// W1-D09: three different offers were live across the site (1 free week,
// free 30 days, no stated term) with no source of truth, so the same promo
// was described three different ways depending on which page you landed on.
// HITL picked the free 30-day trial. Every heading, sub-line, confirmation
// and CTA label that names the offer now reads from this module, so changing
// the promo is a one-file edit and the pages cannot drift apart again.
//
// This file previously held a three-arm variant system (1 week / 30 day /
// control) with a fixed per-vertical assignment, built for W1-D03's
// systematic offer test. HITL ruled that test out of scope — see
// answerone-out-of-scope-log.md, entry 2 — so there are no arms and no
// per-vertical map. If offer testing is ever back in scope, it comes back
// as a deliberate build, not as leftover scaffolding.

export interface OfferCopy {
  /** Form heading. */
  heading: string;
  /** Sub-line under the heading. */
  subhead: string;
  /** Post-submit confirmation line. */
  confirmation: string;
  /** Short label for CTA bands and buttons. */
  ctaLabel: string;
}

export const OFFER: OfferCopy = {
  heading: 'Start Your Free 30 Days in 60 Seconds.',
  subhead: 'No credit card required for your free 30-day trial.',
  confirmation:
    'A member of our team will reach out within 1 business hour to get your free 30 days started.',
  ctaLabel: 'Start Your Free 30 Days',
};

/**
 * Stable identifier recorded on every lead. If the promo is ever swapped,
 * leads stay attributable to the offer that actually produced them rather
 * than to whatever happens to be live when the report is run.
 */
export const OFFER_ID = 'FREE_30_DAY';

'use client';

// WCAG 1.4.3 (Contrast Minimum). The small labels here were white at 70-80% opacity over
// the light end of the blue-600 -> blue-700 gradient, giving 3.34:1 and 3.89:1 against a
// 4.5:1 requirement at 12px. Measured in a real browser against the composited gradient —
// a source review cannot see this, since the ratio depends on the resolved gradient stop.
// The dimming is now carried by the darker gradient (blue-700 -> blue-800) instead of by
// text opacity, so the visual hierarchy survives while every label reads at full white.
export function TrustBadge() {
  return (
    <div className="my-8 bg-gradient-to-r from-blue-700 to-blue-800 rounded-lg p-6 shadow-xl border border-blue-400/30">
      <div className="flex flex-col md:flex-row items-center justify-center gap-6">
        <div className="text-center md:text-left flex-1">
          <p className="text-white text-sm uppercase tracking-wider font-semibold mb-1">★ Award-Winning Excellence ★</p>
          <p className="text-white font-bold text-lg">AnswerOne: 50+ Years of Proven Reliability</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <p className="text-white text-xs uppercase tracking-wider mb-1">ATSI Award</p>
            <p className="text-white font-black text-2xl">19 YRS</p>
            <p className="text-white text-xs">Excellence</p>
          </div>
          <div className="h-12 w-px bg-white/30 hidden sm:block"></div>
          <div className="text-center">
            <p className="text-white text-xs uppercase tracking-wider mb-1">CAM-X Award</p>
            <p className="text-white font-black text-2xl">15 YRS</p>
            <p className="text-white text-xs">Top Tier</p>
          </div>
        </div>
      </div>
    </div>
  );
}

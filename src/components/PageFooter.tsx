import Image from "next/image";
import Link from "next/link";

export default function PageFooter() {
  return (
    <footer className="bg-brand-black text-white py-12">
      <div className="container mx-auto px-4">
        {/* W1-C04: the unsourced "average annual loss" stat panel that sat beside this CTA was
            removed at HITL's direction. Because it lived here in the shared footer it rendered
            on every page of the site, not the homepage alone, so it was cut sitewide rather
            than sourced. The calculator link stays and does the same job honestly: it invites
            the reader to compute their own number from their own call volume instead of
            asserting an average nobody can substantiate. (Figure deliberately not repeated in
            this comment — production source maps are enabled, so it would still ship in the
            served bytes and trip a later audit. See the ledger for the value.) */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-lg p-8 mb-12 border border-blue-500/30">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-3">What's a Missed Call Really Costing You?</h3>
            <p className="text-slate-300 mb-4">Use our calculator to discover how much revenue you're losing every year to voicemail, busy signals, and unanswered calls.</p>
            <Link href="/human-vs-ai/the-cost-of-missed-calls" className="inline-block bg-brand-red hover:bg-opacity-90 text-white font-bold px-6 py-3 rounded transition">
              Try the Calculator →
            </Link>
          </div>
        </div>

        {/* Answering-service cluster links. Rendered unconditionally — never
            behind a JS state gate, or a static export drops them entirely. */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12 pb-8 border-b border-white/10">
          <div>
            <h3 className="font-bold mb-3 uppercase text-sm tracking-wide text-slate-300">Answering Service By Industry</h3>
            <ul className="space-y-2 text-slate-300">
              <li><Link href="/answering-service/law-firms" className="hover:underline">Law Firms</Link></li>
              <li><Link href="/answering-service/hvac-home-services" className="hover:underline">HVAC &amp; Home Services</Link></li>
              <li><Link href="/answering-service/medical-dental" className="hover:underline">Medical &amp; Dental</Link></li>
              <li><Link href="/answering-service/property-management" className="hover:underline">Property Management</Link></li>
              <li><Link href="/answering-service/heating-oil-burner-service" className="hover:underline">Heating Oil &amp; Burner Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-3 uppercase text-sm tracking-wide text-slate-300">Pricing &amp; Plans</h3>
            <ul className="space-y-2 text-slate-300">
              <li><Link href="/pricing" className="hover:underline">Answering Service Pricing</Link></li>
              <li><Link href="/compare/ruby-alternative" className="hover:underline">Ruby Receptionist Alternative</Link></li>
              <li><Link href="/free-trial" className="hover:underline">Free Trial</Link></li>
              <li><Link href="/get-started" className="hover:underline">Get Started</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-3 uppercase text-sm tracking-wide text-slate-300">Areas We Serve</h3>
            <ul className="space-y-2 text-slate-300">
              <li><Link href="/locations/brooklyn" className="hover:underline">Brooklyn</Link></li>
              <li><Link href="/locations/queens" className="hover:underline">Queens</Link></li>
              <li><Link href="/locations/manhattan" className="hover:underline">Manhattan</Link></li>
              <li><Link href="/locations/the-bronx" className="hover:underline">The Bronx</Link></li>
              <li><Link href="/locations/staten-island" className="hover:underline">Staten Island</Link></li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            {/* W1-C02: "the most experienced" was a comparative claim against unnamed
                competitors with no basis. Softened to a hedge the 1967 date supports. */}
            <p className="text-lg mb-4">
              In business since 1967, AnswerOne is one of the most established answering services
              in the New York area.
            </p>
            {/* W1-W08: was comma-spliced onto a quoted clause, which read as a dropped capital. */}
            <p className="text-lg italic">
              We do more than answer the phones &mdash; we make you and your company look good.
            </p>
          </div>

          <div className="text-center">
            <Image
              src="/images/logo.svg"
              alt="AnswerOne logo"
              width={404}
              height={50}
              className="mx-auto mb-4 h-12 w-auto"
              loading="lazy"
            />
            <p className="mb-2">7014 13th Avenue, Brooklyn NY 11228</p>
            <p className="mb-4">+1 (718) 748-8888 phone</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/features" className="hover:underline">Features</Link>
              <Link href="/resources" className="hover:underline">Resources</Link>
              <Link href="/terms-conditions" className="hover:underline">Terms & Conditions</Link>
              <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            </div>
          </div>

          <div className="md:text-right">
            <div className="mb-4 flex flex-col items-center md:items-end gap-4">
              <a href="https://www.showmelocal.com/profile.aspx?bid=15328719" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://www.showmelocal.com/showmelocal-member-15328719" 
                  style={{ width: '150px' }} 
                  alt="AnswerOne, Inc.,Telephone Answering Service,Brooklyn,NY"
                  loading="lazy"
                  width={150}
                  height={50}
                />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm text-slate-400">
          <p className="mb-2">AnswerOne® is a registered trademark of AnswerOne Inc.</p>
          <p>© Copyright 2026. AnswerOne Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

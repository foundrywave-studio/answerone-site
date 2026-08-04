'use client';

import { useState } from 'react';
import { OFFER, OFFER_ID } from '@/lib/offers';

interface LeadCaptureFormProps {
  idPrefix?: string;
}

export default function LeadCaptureForm({ idPrefix = 'lp' }: LeadCaptureFormProps) {
  const copy = OFFER;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    callVolume: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          phone: formData.phone,
          message: `Lead — offer: ${OFFER_ID}\nEst. Monthly Call Volume: ${formData.callVolume}`,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to send');
      }

      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please call us directly at (718) 748-8888.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (submitted) {
    // WCAG 4.1.3. Success replaces the whole form, which is a silent change for a screen
    // reader — the user submits and hears nothing. role="status" announces it politely.
    // aria-hidden on the tick because "check mark" read aloud adds nothing over the heading
    // that follows it.
    return (
      <div role="status" className="bg-white rounded-lg shadow-2xl p-8 text-center">
        <div className="text-green-600 text-5xl mb-4" aria-hidden="true">✓</div>
        {/* Same reason as the form heading above — this replaces it after submit, so
            leaving it an h3 would reintroduce the H1→H3 skip in the submitted state. */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">You&apos;re All Set!</h2>
        <p className="text-gray-600 mb-4">{copy.confirmation}</p>
        <p className="text-sm text-gray-500">
          Can&apos;t wait? Call us now at{' '}
          <a href="tel:17187488888" className="text-brand-red font-bold">(718) 748-8888</a>
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-2xl p-8">
      {/* W1-Q01: h2, not h3. This is the primary section heading on /get-started and
          /free-trial, whose bodies have no other H2 — an h3 here made both pages skip
          H1→H3 (WCAG 1.3.1). */}
      <h2 className="text-2xl font-bold text-gray-900 mb-1">{copy.heading}</h2>
      <p className="text-gray-500 text-sm mb-6">{copy.subhead}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* WCAG 4.1.3 (Status Messages). The submit error used to render into a plain <div>,
            so a screen reader announced nothing when a submission failed — the user was left
            with a form that appeared to do nothing. The live region is rendered
            unconditionally and filled conditionally, rather than mounted alongside its text:
            a region that appears at the same moment as its content is missed by some screen
            readers, which need it present before the text arrives. */}
        <div role="alert" aria-live="assertive">
          {error && (
            <div className="p-3 bg-red-100 text-red-700 rounded text-sm">{error}</div>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-name`} className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
          <input
            type="text"
            id={`${idPrefix}-name`}
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <input
            type="email"
            id={`${idPrefix}-email`}
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition"
            placeholder="you@company.com"
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-company`} className="block text-sm font-medium text-gray-700 mb-1">Company Name & Industry *</label>
          <input
            type="text"
            id={`${idPrefix}-company`}
            name="company"
            required
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition"
            placeholder="Acme Law Firm"
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className="block text-sm font-medium text-gray-700 mb-1">Best Phone Number *</label>
          <input
            type="tel"
            id={`${idPrefix}-phone`}
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition"
            placeholder="(555) 555-5555"
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-volume`} className="block text-sm font-medium text-gray-700 mb-1">Estimated Monthly Call Volume</label>
          <select
            id={`${idPrefix}-volume`}
            name="callVolume"
            value={formData.callVolume}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition bg-white"
          >
            <option value="">Select range</option>
            <option value="Under 100">Under 100 calls</option>
            <option value="100-300">100–300 calls</option>
            <option value="300-500">300–500 calls</option>
            <option value="500-1000">500–1,000 calls</option>
            <option value="1000+">1,000+ calls</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand-red text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide"
        >
          {isSubmitting ? 'Submitting...' : 'Get Started Now'}
        </button>
      </form>
    </div>
  );
}

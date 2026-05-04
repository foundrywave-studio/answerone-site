# AnswerOne Website Updates
## April 2026 — Monthly Summary

---

### Overview

A focused month of conversion improvements, lead capture enhancements, and technical fixes across the AnswerOne website. Every update below was designed to either capture more leads, make it easier for prospects to contact you, or fix issues that were costing you credibility.

---

## 🎯 New: Exit Intent Lead Capture Modal

**The biggest addition this month.** When a visitor moves to leave the site, they now see a branded popup offering a **free 30-day trial** — giving you one last chance to convert them before they're gone.

**What it does:**
- Triggers automatically when a visitor's cursor heads toward closing the tab or navigating away
- Displays only once per session so it never feels spammy
- Collects name, company, phone, and email
- Sends lead data directly to your team via email
- Fully branded in AnswerOne red with trust signals and bullet points

**Why it matters:** Exit intent popups typically recover 10–15% of visitors who would otherwise leave without taking action. On a site with meaningful traffic, that's leads you were previously losing for free.

---

## 📋 30-Day Free Trial Offer — Sitewide

The free trial offer has been updated from 7 days to **30 days** across all forms and touchpoints on the site, including:

- Exit intent modal headline, button, and confirmation message
- Lead capture form copy and submission labels
- All data sent to your inbox is labeled as "30-Day Free Trial" so your team knows exactly what pipeline these leads belong in

---

## 📱 Mobile Click-to-Call — Phone Number Now Visible

Both mobile call buttons (the one in the top header bar and the one inside the mobile menu) previously just read "CLICK TO CALL" with no number shown.

They now display the full number: **CALL (718) 748-8888**

Visitors can see the number before they tap, which builds trust and reduces hesitation — especially important for first-time visitors who haven't committed to the brand yet.

---

## 🗺️ Contact Page Map — Fixed

The Google Maps embed on the `/contact` page was broken and showing a blank box. 

**Root cause:** The site's security headers (Content Security Policy) were blocking Google Maps iframes from loading. Added Google's domains to the approved list.

The map now displays correctly, showing your Brooklyn office location at 7014 13th Avenue.

---

## ✉️ Form Submission Improvements

Several refinements to how form data is collected and processed:

- **Trial form fields updated** — now captures name, company name, telephone number, and email (optional on the trial form, required on the contact form)
- **Fallback sender address** — if a trial lead doesn't provide an email, submissions route cleanly using `admin@answerone.net` so nothing breaks and replies always land somewhere useful
- **Response time expectation** — confirmation message updated to "within 1 business day" so expectations are set correctly from the moment someone submits

---

## 📬 Where Leads Are Going

All form submissions (contact page, exit modal, lead capture form) run through a Cloudflare function and are emailed via Resend to:

| Recipient | Address |
|---|---|
| Admin | admin@answerone.net |
| Operations | answerone@mindspring.com |
| Account Manager | chboyce@myeasydata.com |

**Next step discussed:** Connecting all form submissions into GoHighLevel via webhook so leads flow directly into your CRM pipeline and can trigger automated follow-up sequences.

---

## 📝 Content & SEO

- New article published on answering service ROI
- Sitemap updated to include new pages
- Page metadata improvements across multiple routes for better indexing

---

## Coming Up

- GHL webhook integration — pipe all leads directly into your CRM
- Multi-step free trial application form — a fuller intake that qualifies leads before your team calls
- SMS notification option for new lead alerts

---

*Updates prepared and implemented by your web development team — April 2026.*

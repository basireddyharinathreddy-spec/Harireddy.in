# MYRA Educational Services — Content & Configuration Guide

All website copy, customizable services, FAQs, testimonials, and contact placeholders are centralized so they can be updated cleanly without modifying page components.

## 1. Customizing Services, Copy & Verified Stats
Edit `src/data/siteConfig.ts`:
- **`servicesPage.services`**: Add, edit, or remove confirmed educational services. Set `isPlaceholder: false` once confirmed by MYRA.
- **`home.testimonials.items`**: Replace sample placeholder quotes with verified, approved student or parent stories and set `isSamplePlaceholder: false`.
- **`verifiedStats`**: Leave empty (`[]`) until MYRA provides verified statistics. Once populated, the Home page automatically displays animated counters for those verified figures.
- **`studentSupportPage.faqs`**: Update questions and confirmed response times.

## 2. Configuring Contact Info, WhatsApp, Maps & SMTP Email
Copy `.env.example` to `.env.local` and set your verified details:
- `NEXT_PUBLIC_BUSINESS_EMAIL` & `CONTACT_RECIPIENT_EMAIL`
- `NEXT_PUBLIC_BUSINESS_PHONE`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits only with country code, e.g., `15551234567`)
- `NEXT_PUBLIC_OFFICE_ADDRESS`
- `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` & `NEXT_PUBLIC_GOOGLE_MAPS_URL`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`

When SMTP credentials are configured, submissions to `POST /api/contact` send formatted notification emails via Nodemailer in addition to recording each enquiry locally in `.data/inquiries.jsonl`.

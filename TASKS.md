# Royal Haven — Project Status & Remaining External Tasks

All core engineering, security, backend, database, AI assistant, analytics, and SEO/GEO tasks are **completed, deployed, and live-verified** on `https://www.royalhaven.com.ng`.

---

## Completed & Live-Verified

- [x] **Supabase Database Security & RLS** — Ran `supabase_schema_portal.sql` and `supabase_schema.sql`; live-verified `inquiries` reads, `profiles`, and `posts`/`properties` writes are locked to authenticated staff only (`401`/`[]` for public).
- [x] **Supabase Modern API Keys** — Migrated to `sb_publishable_` and `sb_secret_`; legacy `service_role` JWT key disabled and verified `200 OK`.
- [x] **Staff Super-Admin Accounts** — `ibrahimrilwanolasunkanmi@gmail.com` and `royalhavenrealtyproperty@gmail.com` both active as `super_admin` with self-service password reset on `/admin`.
- [x] **Vercel Environment Variables & Production Deploy** — All 8 env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GROQ_API_KEY`, `GEMINI_API_KEY`, `RESEND_API_KEY`, `RESEND_SENDER_EMAIL`, `EMAIL_RECEIVER`) live on Vercel.
- [x] **AI Inquiry Assistant (`/api/chat`)** — Live-verified with Groq primary (`openai/gpt-oss-20b`), Gemini fallback (`gemini-3.5-flash-lite`), and grounded FAQ fallback.
- [x] **SEO / AEO / GEO & Search Indexing** — All 13 prerendered routes pass Bing & Google checks (`title` 43–54 chars, `meta description` 132–145 chars, crawlable static `<h1>`, `sitemap.xml`, `robots.txt`, `llms.txt`), submitted via Google Search Console, Bing Webmaster Tools, and Bing IndexNow (`202 Accepted`).
- [x] **Google Tag Manager (`GTM-NJSNVBZQ`)** — Installed in `<head>` + `<noscript>` across all 13 routes with SPA `page_view` pushes to `window.dataLayer`.

---

## Remaining Optional / Future Tasks

### 1. Custom Domain Email on Resend (Recommended)
Verifying `royalhaven.com.ng` lets automatic confirmation emails go to every landlord directly from `inquiries@royalhaven.com.ng` instead of Resend's sandbox sender.
1. Open https://resend.com/domains -> **Add Domain** -> enter `royalhaven.com.ng`.
2. Add the 3 DNS records (**DKIM**, **SPF**, **Return-Path**) at your domain registrar and click **Verify**.
3. Update `RESEND_SENDER_EMAIL` in Vercel (and local `.env`) to `Royal Haven Inquiries <inquiries@royalhaven.com.ng>` and redeploy.

### 2. Google Business Profile (Google Maps & Local Search)
1. Open https://business.google.com/create.
2. Business Name: `Royal Haven Realty & Property Managers Ltd`
3. Category: `Property Management Company` | Service Areas: `Lagos State`, `Ogun State`, `Nigeria`
4. Phone: `+234 815 378 5297` | Website: `https://www.royalhaven.com.ng/`
5. Complete Google's verification step.

### 3. Founder Updates (When You Speak With Him)
Collect these details from the founder so we can update the site in one pass:
- **New physical office address** + Google Maps link/coordinates
- **Direct LinkedIn URL** (`linkedin.com/in/...` or `linkedin.com/company/...`) to replace the `https://surl.li/fpiyul` shortener in `src/data/companyData.js` and `index.html`
- Any updated **phone numbers, office hours, service copy, pricing/fees, or Admin Portal workflow changes**

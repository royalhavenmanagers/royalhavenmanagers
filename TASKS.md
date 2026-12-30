# Pending Tasks (External Logins & Future Upgrades)

Everything in the codebase is built and live. Only the external dashboard tasks below require your logins.

### 1. Google Search Console & Sitemap
1. Open https://search.google.com/search-console -> **Add Property** -> URL prefix `https://www.royalhaven.com.ng/`
2. Verify ownership (DNS TXT record or HTML meta tag)
3. Go to **Sitemaps**, submit `sitemap.xml` (covers all 12 static SEO routes)
4. Test `https://www.royalhaven.com.ng/` at https://search.google.com/test/rich-results to confirm `RealEstateAgent`, `WebSite`, and `FAQPage` schemas validate cleanly

### 2. Bing Webmaster Tools & IndexNow (Powers Bing + ChatGPT Search)
1. Open https://www.bing.com/webmasters (you can import directly from Google Search Console in 1 click)
2. Submit `https://www.royalhaven.com.ng/sitemap.xml`
3. Confirm `https://www.royalhaven.com.ng/llms.txt` and `https://www.royalhaven.com.ng/rh7a9c4e2f8b1d6a3e5c0f9b2d4e8a1c.txt` load cleanly
4. Optional instant indexing ping whenever you publish a new article:
   `https://api.indexnow.org/indexnow?url=https://www.royalhaven.com.ng/blog&key=rh7a9c4e2f8b1d6a3e5c0f9b2d4e8a1c`

### 3. Google Analytics 4 (GA4) & Google Business Profile
1. Create a free GA4 property at https://analytics.google.com for `https://www.royalhaven.com.ng/` and share the `G-XXXXXXXXXX` Measurement ID so we can wire it cleanly
2. Create & verify your **Google Business Profile** at https://business.google.com/create:
   - Business Name: `Royal Haven Realty & Property Managers Ltd`
   - Category: `Property Management Company`
   - Service Areas: `Lagos State` and `Ogun State`
   - Phone: `+234 815 378 5297` | Website: `https://www.royalhaven.com.ng/`

### 4. Supabase Security & Schema Deployment
1. In Supabase Dashboard -> **Project Settings -> API**, rotate the `service_role` key (`SUPABASE_SERVICE_ROLE_KEY`)
2. Open **SQL Editor** and run `supabase_schema_portal.sql` first, then `supabase_schema.sql` (activates `public.is_staff()` and tightened RLS on `posts`, `properties`, and `inquiries`)
3. In **Table Editor -> `public.profiles`**, confirm staff accounts have a staff role (`super_admin`, `property_manager`, `accountant`, or `maintenance_staff`)

### 5. Vercel Environment Variables & Resend Email
1. In Vercel -> **Settings -> Environment Variables**, set:
   - `SUPABASE_SERVICE_ROLE_KEY` (the newly rotated key)
   - `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`
   - `VITE_ADMIN_PASSWORD` (strong password for fallback Admin access)
   - `RESEND_API_KEY` & `RESEND_SENDER_EMAIL`
2. To send confirmation emails from `@royalhaven.com.ng`: open https://resend.com/domains, add `royalhaven.com.ng`, add the 3 DNS records (DKIM, SPF, Return-path) at your registrar, verify, and set `RESEND_SENDER_EMAIL` to `Royal Haven Inquiries <inquiries@royalhaven.com.ng>`
3. Trigger a **Redeploy** in Vercel

### 6. Founder Updates (Pending Confirmation)
1. Get the new physical office address, map link/coordinates, direct LinkedIn URL (to replace `https://surl.li/fpiyul`), and any updated phone/hours/Admin requests
2. Update `companyData.office` and `companyData.socials.linkedin` in `src/data/companyData.js` plus the matching JSON-LD fields in `index.html`

### 7. Future Upgrade (Phase 2): Floating AI Assistant
- Add a floating AI inquiry assistant powered by **Groq free API** (primary, ultra-fast) with **Gemini free API** as automatic fallback
- Keep API keys strictly server-side in a Vercel serverless route (`/api/chat`) with rate limiting and grounded strictly on `companyData` + `faqData` so it answers landlord questions accurately and routes hot leads to WhatsApp or the consultation form

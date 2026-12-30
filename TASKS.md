# Royal Haven — Step-by-Step External Tasks Guide

Everything in the website codebase is already built, secured, and deployed to Vercel. The tasks below are the **only remaining steps** that require your external dashboard logins (Supabase, Vercel, Resend, Google, and Bing).

Do them in the order listed below — **Steps 1 & 2 (Supabase + Vercel) are the highest priority** because they secure your live database and activate the Admin/Owner portals and email inquiries.

---

## Step 1: Supabase Security & Database Rules (Do First!)
**Why this matters:** An older Supabase `service_role` key was previously in the repo, and the public tables (`posts`, `properties`, `inquiries`) had open write/read rules. Rotating the key and re-running the SQL schemas locks down your data so only authorized Royal Haven staff can edit articles/listings or view client leads.

1. Log in to **Supabase** (https://supabase.com/dashboard) and open the Royal Haven project.
2. **Rotate the Service Role Key**:
   - Go to **Project Settings -> API**.
   - Find the `service_role` secret key and rotate/regenerate it.
   - Copy the **new `service_role` key** (plus your **Project URL** and **`anon` public key**) — you will paste them into Vercel in Step 2.
3. **Apply the Updated Database Rules**:
   - Open **SQL Editor -> New Query** in Supabase.
   - First, copy & paste the entire contents of `supabase_schema_portal.sql` and click **Run** (this sets up the Owner Portal tables and the `public.is_staff()` security helper).
   - Next, copy & paste the entire contents of `supabase_schema.sql` and click **Run** (this locks down `posts`, `properties`, and `inquiries` using `public.is_staff()`).
4. **Verify Staff Accounts**:
   - Go to **Table Editor -> `public.profiles`**.
   - Make sure every admin/staff email has its `role` set to one of: `super_admin`, `property_manager`, `accountant`, or `maintenance_staff`.
   - Once set, staff can log in at `https://www.royalhaven.com.ng/admin` using their Supabase email + password.

---

## Step 2: Vercel Environment Variables & Redeploy
**Why this matters:** Vercel needs the rotated Supabase key, admin fallback password, and Resend email API key so `/api/portal-sync` and `/api/contact` work in production.

1. Log in to **Vercel** (https://vercel.com) and open the **Royal Haven** project.
2. Go to **Settings -> Environment Variables** and add/update:
   - `SUPABASE_SERVICE_ROLE_KEY` = *(the NEW rotated `service_role` key from Step 1)*
   - `VITE_SUPABASE_URL` = *(your Supabase Project URL)*
   - `VITE_SUPABASE_ANON_KEY` = *(your Supabase `anon` public key)*
   - `VITE_ADMIN_PASSWORD` = *(a strong private password for local Admin fallback)*
   - `RESEND_API_KEY` = *(your Resend API key from https://resend.com/api-keys)*
   - `RESEND_SENDER_EMAIL` = `Royal Haven Inquiries <onboarding@resend.dev>` *(until Step 3 is verified)*
   - `EMAIL_RECEIVER` = `royalhavenrealtyproperty@gmail.com`
3. Go to **Deployments**, click the `...` menu on the latest deployment, and click **Redeploy** so the new environment variables take effect.
4. **Quick Test**: Open `https://www.royalhaven.com.ng`, submit a test consultation form, and confirm you receive the email and see the lead in Supabase `inquiries`.

---

## Step 3: Custom Domain Email on Resend (Optional, Recommended)
**Why this matters:** Without this, client auto-confirmation emails can only send from Resend's sandbox address (`onboarding@resend.dev`). Verifying `royalhaven.com.ng` lets automatic confirmation emails go to every landlord who submits the form, directly from `inquiries@royalhaven.com.ng`.

1. Open https://resend.com/domains and click **Add Domain**.
2. Enter `royalhaven.com.ng`.
3. Copy the 3 DNS records Resend shows (**DKIM**, **SPF**, and **Return-Path**) and paste them into your domain registrar's DNS settings (Namecheap, Whogohost, GoDaddy, or Cloudflare).
4. Return to Resend and click **Verify DNS Records**.
5. Once verified, go back to Vercel -> **Environment Variables**, update `RESEND_SENDER_EMAIL` to:
   `Royal Haven Inquiries <inquiries@royalhaven.com.ng>`
6. Redeploy in Vercel.

---

## Step 4: Google Search Console & Sitemap (Google SEO)
**Why this matters:** Tells Google to crawl and index all **12 statically prerendered pages** (`/`, `/services`, `/calculator`, `/about`, `/blog`, `/property-management-lagos`, `/property-management-ogun`, `/diaspora-landlords`, `/privacy`, `/terms`, and all articles) so Royal Haven shows up when people search *"property managers in Nigeria"*, *"property managers in Lagos"*, or *"property managers in Ogun State"*.

1. Open https://search.google.com/search-console.
2. Click the top-left dropdown -> **Add Property** -> choose **URL prefix** -> enter `https://www.royalhaven.com.ng/`.
3. Verify ownership (easiest via DNS TXT record at your registrar, or share the verification HTML meta tag with me to add to `index.html`).
4. On the left menu, click **Sitemaps**, type `sitemap.xml`, and click **Submit**.
5. Click **URL Inspection** at the top, paste `https://www.royalhaven.com.ng/`, and click **Request Indexing** (repeat for `/property-management-lagos`, `/property-management-ogun`, and `/calculator`).
6. Test your homepage at https://search.google.com/test/rich-results to confirm `RealEstateAgent`, `WebSite`, and `FAQPage` schemas validate with zero errors.

---

## Step 5: Bing Webmaster Tools & IndexNow (Bing + ChatGPT Search / AEO)
**Why this matters:** Bing powers Microsoft Copilot and feeds **ChatGPT Search**. Verifying here + using IndexNow gets your site indexed in both Bing and AI search engines much faster.

1. Open https://www.bing.com/webmasters and sign in.
2. Click **Import from Google Search Console** (1-click verification once Step 4 is done) or add `https://www.royalhaven.com.ng/` manually.
3. Under **Sitemaps**, submit `https://www.royalhaven.com.ng/sitemap.xml`.
4. Open these two URLs in your browser to confirm they are live:
   - AI Search Guide: `https://www.royalhaven.com.ng/llms.txt`
   - IndexNow Key: `https://www.royalhaven.com.ng/rh7a9c4e2f8b1d6a3e5c0f9b2d4e8a1c.txt`
5. Whenever you publish a new article or update a page, visit this URL once to ping Bing/AI engines for instant re-indexing:
   `https://api.indexnow.org/indexnow?url=https://www.royalhaven.com.ng/blog&key=rh7a9c4e2f8b1d6a3e5c0f9b2d4e8a1c`

---

## Step 6: Google Analytics 4 (GA4) & Google Business Profile
**Why this matters:** GA4 lets you see real visitor counts, top pages, and which Google searches bring landlords; Google Business Profile gets Royal Haven onto **Google Maps** and local "near me" searches in Nigeria.

1. **Google Analytics 4**:
   - Open https://analytics.google.com -> create a free GA4 property for `https://www.royalhaven.com.ng/`.
   - Copy your Measurement ID (`G-XXXXXXXXXX`) and send it to me so I can wire it cleanly into `index.html`.
2. **Google Business Profile**:
   - Open https://business.google.com/create.
   - Business Name: `Royal Haven Realty & Property Managers Ltd`
   - Category: `Property Management Company`
   - Service Areas: `Lagos State`, `Ogun State`, `Nigeria`
   - Phone: `+234 815 378 5297`
   - Website: `https://www.royalhaven.com.ng/`
   - Complete Google's verification step (SMS, video, or postcard).

---

## Step 7: Founder Updates (When You Speak With Him)
Collect these details from the founder and send them over so we can update the site in one pass:
- **New physical office address** + Google Maps link/coordinates
- **Direct LinkedIn URL** (`linkedin.com/in/...` or `linkedin.com/company/...`) to replace the `https://surl.li/fpiyul` shortener in `companyData.js` and `index.html`
- Any updated **phone numbers, office hours, service copy, pricing/fees, or Admin Portal workflow changes**
- *(Note: Address, map, phones, and socials are now centralized in `src/data/companyData.js`, plus the matching JSON-LD in `index.html`.)*

---

## Step 8: AI Inquiry Assistant API Keys (Free Tier)
The `/api/chat` backend is built with **Groq free API** as primary and **Gemini free API** as automatic fallback (plus a built-in grounded FAQ fallback even before keys are added).
1. Get a free **Groq API key** at https://console.groq.com/keys
2. Get a free **Gemini API key** at https://aistudio.google.com/apikey
3. In Vercel -> **Settings -> Environment Variables**, add:
   - `GROQ_API_KEY` = *(your Groq key)*
   - `GEMINI_API_KEY` = *(your Gemini key)*
4. Trigger a **Redeploy** in Vercel (never prefix these with `VITE_` — they stay strictly server-side).

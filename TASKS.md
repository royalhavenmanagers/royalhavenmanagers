# Pending Tasks

Here are the remaining tasks that need your attention outside the codebase.

### 1. Google Search Console and Sitemap
Submit your sitemap so Google can index your new pages and show the FAQ accordion snippets.
1. Open https://search.google.com/search-console
2. In the top left dropdown, select Add Property
3. Choose URL prefix and enter https://www.royalhaven.com.ng/
4. On the left menu, click Sitemaps
5. In the box, type sitemap.xml and click Submit
6. To confirm Google sees your FAQ schema, test your homepage at https://search.google.com/test/rich-results

### 2. Google Business Profile
Help local clients in Lagos and Ogun State find Royal Haven on Google Search and Google Maps.
1. Open https://business.google.com/create
2. Enter the business name: Royal Haven Realty & Property Managers Ltd
3. Select Property Management Company as the category
4. Add service areas: Lagos State and Ogun State
5. Enter phone number: +234 815 378 5297
6. Enter website: https://www.royalhaven.com.ng/
7. Complete the verification step

### 3. Custom Domain Email Setup (Optional)
If you want automatic confirmation emails sent from your own domain rather than a generic address:
1. Open https://resend.com/domains
2. Add royalhaven.com.ng
3. Add the three DNS records provided by Resend to your domain registrar
4. Update RESEND_SENDER_EMAIL in Vercel to inquiries@royalhaven.com.ng

### 4. Supabase Security and Schema Deployment
Apply the tightened database rules and rotate the previously exposed service key.
1. Open your Supabase Dashboard and go to Project Settings -> API
2. Rotate the `service_role` key (`SUPABASE_SERVICE_ROLE_KEY`) and copy the new key for Vercel
3. Open the SQL Editor in Supabase and run `supabase_schema_portal.sql` first
4. Next, run `supabase_schema.sql` in the SQL Editor so `public.is_staff()` and the tightened Row Level Security policies on `posts`, `properties`, and `inquiries` are active
5. Open Table Editor -> `public.profiles` and confirm every staff account has a staff role (`super_admin`, `property_manager`, `accountant`, or `maintenance_staff`)

### 5. Vercel Environment Variables and Redeploy
Add the required server and client environment variables so portal sync, admin login, and contact emails work in production.
1. Open your Royal Haven project in Vercel and go to Settings -> Environment Variables
2. Set `SUPABASE_SERVICE_ROLE_KEY` to the newly rotated service role key from Supabase
3. Confirm `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set to your Supabase project URL and anon key
4. Set `VITE_ADMIN_PASSWORD` to a strong password for Admin Portal access
5. Set `RESEND_API_KEY` and `RESEND_SENDER_EMAIL` for consultation email delivery
6. Go to Deployments and trigger a fresh Redeploy so the updated environment variables take effect

### 6. Founder Content Updates (Pending Confirmation)
Once the founder confirms the final office details, update the centralized data so every page stays in sync.
1. Collect the new physical office address, map coordinates or Google Maps link, and any updated phone numbers, office hours, or team details
2. Update the `office` block (and any contact or leadership fields) in `src/data/companyData.js` — the Navbar, Footer, and ContactModal pull from this single file
3. Update the matching address and business details in the `RealEstateAgent` JSON-LD block inside `index.html`

### 7. Bing Webmaster Tools, IndexNow & AI Search (ChatGPT / Perplexity)
Bing powers Microsoft Copilot and feeds ChatGPT Search — verifying here boosts both Bing and AI search visibility.
1. Open https://www.bing.com/webmasters and sign in (you can import directly from Google Search Console in 1 click)
2. Add `https://www.royalhaven.com.ng/` and submit `https://www.royalhaven.com.ng/sitemap.xml`
3. Verify your live AI guide is reachable at `https://www.royalhaven.com.ng/llms.txt`
4. Verify your IndexNow key file is reachable at `https://www.royalhaven.com.ng/rh7a9c4e2f8b1d6a3e5c0f9b2d4e8a1c.txt`
5. Optional: ping IndexNow after publishing new blog articles to trigger instant Bing/AI re-indexing:
   `https://api.indexnow.org/indexnow?url=https://www.royalhaven.com.ng/blog&key=rh7a9c4e2f8b1d6a3e5c0f9b2d4e8a1c`

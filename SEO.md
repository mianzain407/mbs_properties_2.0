# MBS Properties — Complete SEO, GEO & Off-Site Authority Roadmap

> Saved master action plan covering on-site technical upgrades, Google Search Console, Bing Webmaster Tools (ChatGPT/Copilot), Google Business Profile, reviews, PR/backlinks, and video/social authority.
> **Updated Audit Score (Dec 2026):**
> - **On-Site Technical SEO & GEO Readiness:** **9.5 – 10 / 10** *(Completed `/insights/[slug]` SEO pages & structured HTML allocation tables across hub pages)*
> - **Real-World Google & AI Top-Ranking Readiness:** **4.5 / 10** *(requires remaining off-site authority & indexing steps below)*

---

## 1. Already Implemented in Website Codebase
- `app/robots.ts`: Explicitly allows Googlebot, Bingbot, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Google-Extended`, `ClaudeBot`, `Applebot-Extended`, `Meta-ExternalAgent`, etc.
- `public/llms.txt` & `public/llms-full.txt`: AI knowledge dossiers containing SECP CUIN (`0357295`), FBR NTN & DNFBP (`K023680`), LCCI membership, 4 Lahore offices, and developer partnerships.
- `components/seo/JsonLd.tsx`: Schema.org `@graph` (`RealEstateAgent`, `Organization`, statutory credentials, leadership, and 4 Lahore branch `subOrganization` entries).
- `app/sitemap.ts`: Dynamically includes `/`, `/etihad-town`, `/urban-city-lahore`, `/abs-developers`, `/commercial`, `/projects`, `/inventory`, `/credentials`, `/about`, `/investment`, `/insights`, `/contact`, all `/projects/[slug]`, all `/insights/[slug]`, and all live non-hidden `/inventory/[slug]` listings from Supabase.
- `app/insights/[slug]/page.tsx`: Dedicated static SEO article pages with `Article` + `BreadcrumbList` JSON-LD schema, canonical tags, executive takeaways, and interlinked project hub CTAs.
- `components/seo/StructuredAllocationTable.tsx`: Semantic HTML `<table>` allocation & payment-schedule matrices embedded on `/etihad-town`, `/urban-city-lahore`, `/abs-developers`, and `/commercial`.

---

## 2. Standard Brand & NAP Copy-Paste Block
Use **this exact wording everywhere** (Google Maps, Zameen, OLX, YouTube, LinkedIn, PR, Directories) so search engines and AI merge all signals into one entity:

- **Legal Name:** MBS PROPERTIES (PRIVATE) LIMITED
- **Registration:** SECP Incorporation CUIN: `0357295` | FBR Taxpayer NTN & DNFBP Broker Reg: `K023680` (CTO Lahore)
- **Leadership:** Zulnurain Mustafa (Founder & CEO — Member, Lahore Chamber of Commerce & Industry [LCCI]; Member, Pakistan Youth Parliament) & Mian Qasim (Partner & Co-Founder)
- **Registered Head Office:** 499 Bilal Block, Nishtar Colony, Main Ferozepur Road, Lahore, Pakistan
- **Hours:** Mon – Sat, 10:00 AM – 7:00 PM
- **Phone / WhatsApp:** `+92 320 7000699` | Partner Direct: `+92 320 7000691` | Landline: `042-36438442`
- **Email:** `info@mbsproperties.co`
- **Website:** `https://www.mbsproperties.co`
- **Authorized Partner Focus:** ABS Developers (Burj Quaid, Pearl One Courtyard, Pearl One Tower), Etihad Town Lahore (Phases 1–5, Phase 5 Priority), Urban City Lahore (City Venture & Commercial Vista), Lahore Commercial Real Estate.

---

## 3. Remaining Optional On-Site Task
- [ ] **Optional HTML Verification Meta Tags (`app/layout.tsx`):** Add `metadata.verification` for Google Search Console (`google`) and Bing (`msvalidate.01`) if DNS TXT verification is not used.

---

## 4. Stage 1 (Week 1): Search Console & Webmaster Indexing

### A. Google Search Console (GSC)
1. Open [Google Search Console](https://search.google.com/search-console) and sign in with the official company Gmail.
2. Click **Add Property**:
   - **Option A — Domain (Recommended):** Enter `mbsproperties.co` (no `https://`). Copy the `google-site-verification=...` **TXT record** into your domain registrar DNS settings (GoDaddy / Namecheap / Cloudflare / Hostinger), wait 2–5 minutes, and click **Verify**.
   - **Option B — URL Prefix (HTML Tag):** Enter `https://www.mbsproperties.co`, pick **HTML tag**, paste `content="..."` into `app/layout.tsx` (`metadata.verification.google`), deploy, then click **Verify**.
3. Go to **Sitemaps** in left menu → enter `sitemap.xml` → **Submit** → confirm **Success**.
4. Use **URL Inspection → Request Indexing** on priority URLs:
   - `https://www.mbsproperties.co/`
   - `https://www.mbsproperties.co/etihad-town`
   - `https://www.mbsproperties.co/urban-city-lahore`
   - `https://www.mbsproperties.co/abs-developers`
   - `https://www.mbsproperties.co/commercial`
   - `https://www.mbsproperties.co/credentials`
   - `https://www.mbsproperties.co/contact`

### B. Bing Webmaster Tools *(Crucial for ChatGPT Search & Microsoft Copilot)*
1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) and sign in.
2. Click **"Import from Google Search Console"** and connect the same Gmail used in GSC (auto-verifies domain + imports `sitemap.xml` in one click).
   - *(Manual fallback: get `msvalidate.01` meta tag content and add to `app/layout.tsx`.)*
3. Check **Sitemaps** shows `https://www.mbsproperties.co/sitemap.xml` as **Success**, and use **URL Submission** to submit the core pages above.

---

## 5. Stage 2 (Weeks 1–2): Google Business Profile & Offline Verification
- [ ] **Verify Registered HQ First:** Create/verify Google Business Profile for `499 Bilal Block, Nishtar Colony, Main Ferozepur Road, Lahore` (keep outside signboard, interior desk, and SECP/FBR documents ready for Google video verification).
- [ ] **Verify Additional Branches Only When Physically Ready:** Add DHA Raya Phase 6 Commercial, Etihad Town Phase 2, and Lavandus Block Bahria Town only when each office has active branding/signage and staff present to pass video verification (prevents duplicate/virtual-office suspensions).
- [ ] **Optimize GBP Categories & Services:** Primary category `Real estate agency`; secondary `Commercial real estate agency`, `Real estate consultant`; add services for Etihad Town Phases 1–5, Urban City Lahore / Commercial Vista, ABS Developers (Burj Quaid & Pearl One).

---

## 6. Stage 3 (Weeks 2–4): Reviews & Third-Party Trust Citations
- [ ] **Google Maps Reviews Target (15–20 genuine reviews/month):** Request authentic reviews from closed/consulted clients mentioning real project names and transparency (e.g., *Etihad Town Phase 5*, *Burj Quaid*, *Urban City Commercial Vista*, *SECP/FBR compliance*, *Zulnurain Mustafa / Mian Qasim*).
- [ ] **Property Portals & Business Profiles:** Complete agency profiles with consistent NAP, SECP `0357295`, FBR `K023680`, and link to `https://www.mbsproperties.co`:
  - Zameen.com Agency Profile
  - Graana
  - OLX Pakistan Verified Business
  - PropSure
  - BusinessList.pk / Jamals Yellow Pages / Crunchbase / Trustpilot

---

## 7. Stage 4 (Months 1–3): High-Authority Backlinks & Developer Mentions
- [ ] **Official Developer Partner Listings:** Request ABS Developers, Etihad Town, and Urban City Lahore marketing/channel departments to list/tag `MBS Properties` with a backlink to `https://www.mbsproperties.co` on their official authorized dealer pages or social channels.
- [ ] **LCCI & Pakistani Business Media / PR:** Leverage Zulnurain Mustafa's LCCI membership for chamber directory listings, interviews, or credible digital business press (e.g., UrduPoint, ProPakistani, Minute Mirror, Business Recorder) citing `MBS PROPERTIES (PRIVATE) LIMITED`, `SECP 0357295`, and `mbsproperties.co`.
- [ ] **Branded Shareable PDFs:** Distribute clean branded payment plan & verification PDFs containing `https://www.mbsproperties.co` URLs across investor networks.

---

## 8. Stage 5 (Ongoing): YouTube, LinkedIn & Social Search Authority
- [ ] **YouTube SEO (Ongoing — Channel & First 3 Shorts Linked):** Official YouTube channel (`@MBSPropertiesPvtLimited`) and initial 3 project Shorts (`VideoObject` schema + lazy embed) are live on `/etihad-town`, `/urban-city-lahore`, `/abs-developers`, and project profiles. Keep uploading weekly site updates & replace/add any missing 2nd videos per project in `data/videos.ts`.
- [ ] **LinkedIn Authority Articles (Bi-Weekly):** Publish institutional guides from Founder & CEO's profile covering FBR DNFBP verification, Overseas Pakistani Roshan Digital Account (RDA) safety, and Lahore commercial corridors, linking back to `/credentials`, `/commercial`, and `/investment`.
- [ ] **Cross-Platform Consistency:** Ensure Instagram, TikTok, Facebook, and LinkedIn bios all display `mbsproperties.co` and matching legal/contact credentials.

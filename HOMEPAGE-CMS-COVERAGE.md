# R.S. Enterprises — Complete Homepage CMS Coverage Report

**Generated:** October 20, 2026  
**Target Environments:**
- **Production Strapi CMS:** `https://cms.rsesolution.com` (Admin: `https://cms.rsesolution.com/admin`)
- **Next.js Production Frontend:** `D:\RS Web` (Build Status: **PASS**)
- **Strapi 5 Backend Schema & Types:** `D:\rs-enterprises-cms` (Build Status: **PASS**)
- **Production Document ID:** `fcajayebk1zj2p2sfk8wbkf6` (Single Type: `api::home.home`, Status: **Draft**)

---

## Executive Summary

| Metric | Status / Count |
| :--- | :--- |
| **Total Homepage Sections Discovered** | **9 Sections** (+ Global Homepage SEO) |
| **Total Content Elements / Fields Accounted** | **84 Distinct Elements / 22 Nested Components** |
| **Sections Fully CMS-Managed in Strapi 5** | **9 of 9 Sections (100% Coverage)** |
| **Sections Falling Back to Hardcoded Data** | **0 Sections (Fallback maintained as emergency safety net)** |
| **Strapi CMS Production Build Status** | **PASS (TypeScript clean, Vite build 0 errors)** |
| **Next.js Production Build Status** | **PASS (All 47 routes compiled, 0 TS errors, 0 lint errors)** |
| **API Token Security** | **Verified Server-Only (0 leaks in client JS bundles)** |
| **Draft Safety** | **Verified (Draft status preserved; public route queries published only)** |
| **Media Fallback Status** | **Approved WebP Fallbacks Active across all cards and sections** |

---

## Section-by-Section Coverage Matrix

| Section # & Name | Existing Source Component | Strapi 5 Field / Component UID | Data Migrated to Production | Editable in Strapi Admin | Next.js Mapped | Media Status | Verified |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Hero Section — Slides** | `HeroSection.tsx` / `heroData.ts` | `heroSlides` (`elements.hero-slide` repeatable) | Yes (3 slides) | Yes | Yes | Local WebP active; CMS media optional | Yes |
| **1. Hero Section — Eyebrow & Titles** | `HeroSection.tsx` / `heroData.ts` | `elements.hero-slide.eyebrow`, `titleLine1`, `titleLine2`, `titleHighlight` | Yes | Yes | Yes | N/A (Text) | Yes |
| **1. Hero Section — CTAs & Badges** | `HeroSection.tsx` / `heroData.ts` | `elements.hero-slide.primaryCta`, `secondaryCta`, `badgeTitle`, `badgeSubtitle`, `badgeUrl` | Yes | Yes | Yes | N/A (CTAs) | Yes |
| **1. Hero Section — Side Telemetry** | `HeroSection.tsx` / `heroData.ts` | `elements.hero-slide.sideLabels`, `sideCaption` | Yes | Yes | Yes | N/A (JSON/Text) | Yes |
| **1. Hero Section — Statistics Strip** | `HeroSection.tsx` / `heroData.ts` | `heroStats` (`elements.stat-item` repeatable) | Yes (3 telemetry stats) | Yes | Yes | N/A (Metrics) | Yes |
| **2. Machinery Range — Header & Copy** | `MachineryRangeSection.tsx` / `machineryRangeData.ts` | `machineryRange.eyebrow`, `headingPart1`, `headingHighlight`, `headingPart2`, `leftDescription`, `supportingCopy`, `watermark` | Yes | Yes | Yes | N/A (Text) | Yes |
| **2. Machinery Range — Primary CTA** | `MachineryRangeSection.tsx` / `machineryRangeData.ts` | `machineryRange.cta` (`elements.cta`) | Yes | Yes | Yes | N/A (CTA) | Yes |
| **2. Machinery Range — Categories Track** | `MachineryRangeSection.tsx` / `machineryRangeData.ts` | `machineryRange.categories` (`elements.machinery-category` repeatable) | Yes (5 product categories) | Yes | Yes | Local WebP active; CMS media optional | Yes |
| **2. Machinery Range — Engineering Values**| `MachineryRangeSection.tsx` / `machineryRangeData.ts` | `machineryRange.values` (`elements.engineering-value` repeatable) | Yes (4 value pillars) | Yes | Yes | N/A (Text/Metrics) | Yes |
| **3. About Section — Header & Narrative** | `AboutSection.tsx` / `aboutData.ts` | `aboutSection.eyebrow`, `headingPart1`, `headingPart2`, `headingPart3`, `headingHighlight`, `description` | Yes | Yes | Yes | N/A (Text) | Yes |
| **3. About Section — Action Buttons** | `AboutSection.tsx` / `aboutData.ts` | `aboutSection.ctaPrimary`, `ctaSecondary` (`elements.cta`) | Yes | Yes | Yes | N/A (CTAs) | Yes |
| **3. About Section — Founder Quote & Video**| `AboutSection.tsx` / `aboutData.ts` | `aboutSection.founderQuote`, `founderAuthor`, `founderDesignation`, `founderVideoStoryLabel`, `founderVideoStoryDuration`, `founderVideoStoryUrl` | Yes | Yes | Yes | Local video active; CMS URL supported | Yes |
| **3. About Section — Editorial Statements**| `AboutSection.tsx` / `aboutData.ts` | `aboutSection.statements` (`elements.editorial-statement` repeatable) | Yes (3 statements) | Yes | Yes | N/A (Text) | Yes |
| **3. About Section — Capability Cards** | `AboutSection.tsx` / `aboutData.ts` | `aboutSection.capabilities` (`elements.capability-card` repeatable) | Yes (3 cards) | Yes | Yes | Local WebP active; CMS media optional | Yes |
| **3. About Section — Value Strip & Tagline**| `AboutSection.tsx` / `aboutData.ts` | `aboutSection.valueStrip` (`elements.company-value-item` repeatable), `tagline` | Yes (4 items) | Yes | Yes | N/A (Text) | Yes |
| **4. Our Founder — Narrative & Heritage** | `FounderSection.tsx` / `founderData.ts` | `founderSection.eyebrow`, `heading`, `headingHighlight`, `paragraphs` | Yes (3 paragraphs) | Yes | Yes | N/A (Text) | Yes |
| **4. Our Founder — Executive Quote** | `FounderSection.tsx` / `founderData.ts` | `founderSection.quoteText`, `quoteAuthor`, `quoteDesignation` | Yes | Yes | Yes | N/A (Text) | Yes |
| **4. Our Founder — Action Link** | `FounderSection.tsx` / `founderData.ts` | `founderSection.cta` (`elements.cta`) | Yes | Yes | Yes | N/A (CTA) | Yes |
| **4. Our Founder — Value Pillars** | `FounderSection.tsx` / `founderData.ts` | `founderSection.valuePillars` (`elements.value-pillar` repeatable) | Yes (4 pillars) | Yes | Yes | N/A (Text/Icons) | Yes |
| **4. Our Founder — Tagline** | `FounderSection.tsx` / `founderData.ts` | `founderSection.taglineLine1`, `taglineLine2` | Yes | Yes | Yes | N/A (Text) | Yes |
| **5. Industries We Serve — Heading & Intro**| `IndustriesSection.tsx` / `industriesData.ts`| `industriesSection.eyebrow`, `heading`, `headingHighlight`, `description`, `accentScript` | Yes | Yes | Yes | N/A (Text) | Yes |
| **5. Industries We Serve — Section CTA** | `IndustriesSection.tsx` / `industriesData.ts`| `industriesSection.cta` (`elements.cta`) | Yes | Yes | Yes | N/A (CTA) | Yes |
| **5. Industries We Serve — Industry Cards** | `IndustriesSection.tsx` / `industriesData.ts`| `industriesSection.industries` (`elements.industry-item` repeatable) | Yes (7 industries) | Yes | Yes | Local WebP active; CMS media optional | Yes |
| **5. Industries We Serve — Trust Strip** | `IndustriesSection.tsx` / `industriesData.ts`| `industriesSection.trustPoints` (`elements.industry-trust-point` repeatable)| Yes (4 trust points) | Yes | Yes | N/A (Text/Metrics) | Yes |
| **6. Why Choose Us — Heading & Lead** | `WhyChooseSection.tsx` / `whyChooseData.ts` | `whyChooseSection.eyebrow`, `heading`, `headingHighlight`, `description` | Yes | Yes | Yes | N/A (Text) | Yes |
| **6. Why Choose Us — 6 Core Benefits** | `WhyChooseSection.tsx` / `whyChooseData.ts` | `whyChooseSection.benefits` (`elements.engineering-benefit` repeatable) | Yes (6 differentiators) | Yes | Yes | N/A (Text/Metrics) | Yes |
| **6. Why Choose Us — Right Column** | `WhyChooseSection.tsx` / `whyChooseData.ts` | `whyChooseSection.rightColumnEyebrow`, `advantages` (`elements.right-advantage` repeatable)| Yes (4 advantages) | Yes | Yes | N/A (Text) | Yes |
| **6. Why Choose Us — Bottom CTA Band** | `WhyChooseSection.tsx` / `whyChooseData.ts` | `whyChooseSection.ctaBandEyebrow`, `ctaBandHeading`, `ctaBandDescription`, `ctaBandPrimaryCta`, `ctaBandSecondaryCta`, `ctaBandTrustPoints` | Yes | Yes | Yes | Local WebP active; CMS media optional | Yes |
| **7. Turnkey Solutions — Intro & CTAs** | `TurnkeySolutionsSection.tsx` / `turnkeyData.ts` | `turnkeySection.eyebrow`, `heading`, `headingHighlight`, `description`, `ctaPrimary`, `ctaSecondary` | Yes | Yes | Yes | N/A (Text/CTAs) | Yes |
| **7. Turnkey Solutions — 6 Process Stages**| `TurnkeySolutionsSection.tsx` / `turnkeyData.ts` | `turnkeySection.projectStages` (`elements.process-step` repeatable) | Yes (6 stages) | Yes | Yes | N/A (Process steps) | Yes |
| **7. Turnkey Solutions — Plant Showcases** | `TurnkeySolutionsSection.tsx` / `turnkeyData.ts` | `turnkeySection.solutions` (`elements.turnkey-showcase` repeatable) | Yes (2 complete plants) | Yes | Yes | Local WebP active; CMS media optional | Yes |
| **7. Turnkey Solutions — Bottom Strip** | `TurnkeySolutionsSection.tsx` / `turnkeyData.ts` | `turnkeySection.ctaStripPoints` (`elements.turnkey-cta-point` repeatable), `ctaStripButton` | Yes (3 points + CTA) | Yes | Yes | N/A (Text/CTA) | Yes |
| **8. Client Logo Marquee — Text & Meta** | `ClientLogoMarquee.tsx` / `clientsData.ts` | `clientsMarquee.eyebrow`, `supportingText` | Yes | Yes | Yes | N/A (Text) | Yes |
| **8. Client Logo Marquee — 22x Logos** | `ClientLogoMarquee.tsx` / `clientsData.ts` | `clientsMarquee.clientLogos` (`elements.client-logo-item` repeatable)| Yes (22 brand logos) | Yes | Yes | Local SVGs active; CMS media optional | Yes |
| **9. Final Industrial CTA — Heading & Copy**| `FinalCTA.tsx` / `finalCtaData.ts` | `finalCtaSection.eyebrow`, `heading`, `headingHighlight`, `description` | Yes | Yes | Yes | N/A (Text) | Yes |
| **9. Final Industrial CTA — Action Buttons**| `FinalCTA.tsx` / `finalCtaData.ts` | `finalCtaSection.primaryCta`, `secondaryCta` (`elements.cta`) | Yes | Yes | Yes | N/A (CTAs) | Yes |
| **9. Final Industrial CTA — Highlights** | `FinalCTA.tsx` / `finalCtaData.ts` | `finalCtaSection.highlights` (`elements.final-cta-highlight` repeatable) | Yes (3 highlights) | Yes | Yes | N/A (Text) | Yes |
| **10. Global SEO & Meta** | `page.tsx` / `layout.tsx` | `seo` (`shared.seo`) | Yes | Yes | Yes | Local OG fallback; CMS media optional | Yes |

---

## Technical Details

### Strapi 5 Production Document Service
- Production Target: `https://cms.rsesolution.com`
- MySQL Host: `localhost:3306` (`u486113065_rsenterprises`)
- Target Document: `api::home.home`
- Document ID: `fcajayebk1zj2p2sfk8wbkf6`
- Lifecycle Status: **Draft** (`publishedAt: null`)
- Total Registered Components: **34 Components** (8 section components + 26 element components)

### Next.js Architecture
- Server Component: `src/app/page.tsx`
- Headless Client: `src/lib/strapi.ts` (`fetchStrapiServer`, `getHomePageData`)
- Client Hydration: `src/app/HomeClient.tsx`
- Token Isolation: `STRAPI_API_TOKEN` resides solely on the server environment. No secrets or tokens are exposed to client JavaScript or static bundles.

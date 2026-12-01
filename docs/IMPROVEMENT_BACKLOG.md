# Arablaq Media — Improvement Backlog

## Resolved Issues

### ARB-001: Dead code — orphaned component files
- **Category:** Codebase architecture
- **Severity:** Medium
- **Impact:** 4 component files (custom-cursor.tsx, faq.tsx, floating-actions.tsx, stats.tsx) existed but were not imported anywhere, adding ~16KB of dead code to the codebase.
- **Solution:** Deleted all 4 files.
- **Status:** Resolved
- **Verification:** `bun run scripts/qa-check.ts` — dead code check passes
- **Date:** 2026-01-29

### ARB-002: Missing canonical URL
- **Category:** SEO
- **Severity:** High
- **Impact:** Without a canonical URL, search engines may treat the page as duplicate content if accessed via different URLs.
- **Solution:** Added `alternates.canonical: "/"` and `metadataBase` to layout.tsx metadata.
- **Status:** Resolved
- **Verification:** `document.querySelector("link[rel='canonical']")` returns the canonical URL
- **Date:** 2026-01-29

### ARB-003: Missing sitemap.xml
- **Category:** SEO
- **Severity:** High
- **Impact:** Search engines had no sitemap to discover pages, reducing crawl efficiency.
- **Solution:** Created `src/app/sitemap.ts` using Next.js metadata route convention.
- **Status:** Resolved
- **Verification:** `fetch("/sitemap.xml")` returns 200 with valid XML
- **Date:** 2026-01-29

### ARB-004: Missing JSON-LD structured data
- **Category:** SEO
- **Severity:** Medium
- **Impact:** No structured data for search engines to display rich results (service type, contact info, social profiles).
- **Solution:** Added `ProfessionalService` JSON-LD schema to layout.tsx with name, description, slogan, logo, image, sameAs (Instagram, YouTube), contactPoint, areaServed, knowsAbout, and makesOffer.
- **Status:** Resolved
- **Verification:** `document.querySelector("script[type='application/ld+json']")` returns the schema
- **Date:** 2026-01-29

### ARB-005: External links missing rel="noopener"
- **Category:** Security
- **Severity:** High
- **Impact:** 21 external links used `rel="noreferrer"` without explicit `noopener`. While modern browsers treat `noreferrer` as implying `noopener`, explicit is better for security and older browser compatibility.
- **Solution:** Replaced all `rel="noreferrer"` with `rel="noopener noreferrer"` across 8 component files.
- **Status:** Resolved
- **Verification:** `grep -r 'rel="noreferrer"' src/` returns 0 results; `grep -r 'rel="noopener noreferrer"' src/` returns 21 results
- **Date:** 2026-01-29

### ARB-006: Missing security headers
- **Category:** Security
- **Severity:** Medium
- **Impact:** No X-Content-Type-Options, X-Frame-Options, Referrer-Policy, or Permissions-Policy headers configured.
- **Solution:** Added `headers()` function to next.config.ts with 4 security headers.
- **Status:** Resolved
- **Verification:** `next.config.ts` includes all 4 security headers
- **Date:** 2026-01-29

### ARB-007: Hero h1 overflow at 320px
- **Category:** Responsive
- **Severity:** Medium
- **Impact:** The decorative lime highlight behind "ignore" extended 52px beyond the viewport at 320px width.
- **Solution:** Changed `-inset-x-2` to `inset-x-0 sm:-inset-x-2` so the decorative inset only applies at ≥640px.
- **Status:** Resolved
- **Verification:** Responsive audit at 320px shows no overflow
- **Date:** 2026-01-29

### ARB-008: robots.txt missing sitemap reference
- **Category:** SEO
- **Severity:** Low
- **Impact:** The static robots.txt did not reference the sitemap, reducing discoverability.
- **Solution:** Replaced static robots.txt with `src/app/robots.ts` that includes sitemap URL and host.
- **Status:** Resolved
- **Verification:** `fetch("/robots.txt")` returns content with `Sitemap:` directive
- **Date:** 2026-01-29

### ARB-009: Missing OpenGraph image
- **Category:** SEO / Social sharing
- **Severity:** Medium
- **Impact:** When shared on WhatsApp, Facebook, or X, no preview image was displayed.
- **Solution:** Added OG image (using the origin story Instagram post) and Twitter card image to layout.tsx metadata. Added `metadataBase` for correct URL resolution.
- **Status:** Resolved
- **Verification:** Meta tags include `og:image` and `twitter:image`
- **Date:** 2026-01-29

### ARB-010: Missing theme-color meta
- **Category:** UX
- **Severity:** Low
- **Impact:** Browser address bar did not match the site's cream background on mobile.
- **Solution:** Added `themeColor: "#F2EDE0"` to metadata.
- **Status:** Resolved
- **Verification:** `<meta name="theme-color">` present in head
- **Date:** 2026-01-29

### ARB-011: No automated CI/CD pipeline
- **Category:** Continuous improvement
- **Severity:** High
- **Impact:** No automated checks ran on push or PR, allowing regressions to be introduced silently.
- **Solution:** Created `.github/workflows/ci.yml` with 3 jobs: lint+typecheck, build, accessibility audit. Created `scripts/qa-check.ts` automated QA script.
- **Status:** Resolved
- **Verification:** GitHub Actions workflow file exists and references the QA script
- **Date:** 2026-01-29

---

## Open Issues

### ARB-012: No visual regression testing
- **Category:** Continuous improvement
- **Severity:** Low
- **Impact:** Visual regressions (layout breaks, style changes) can only be caught manually.
- **Recommended solution:** Add Playwright snapshot tests for key pages at desktop and mobile viewports.
- **Status:** Open
- **Verification method:** N/A

### ARB-013: No real-user monitoring (RUM)
- **Category:** Performance
- **Severity:** Low
- **Impact:** Core Web Vitals are measured in lab only, not from real user data.
- **Recommended solution:** Integrate Vercel Analytics or Google Analytics 4 after deployment.
- **Status:** Open
- **Verification method:** N/A — requires deployment

### ARB-014: Large JS bundle (900KB)
- **Category:** Performance
- **Severity:** Medium
- **Impact:** The initial JS transfer is ~900KB across 20 chunks. On slow 3G this could take 5+ seconds.
- **Recommended solution:** Audit which components need `"use client"` — Marquee, Manifesto, and other static content sections could potentially be server components. However, Framer Motion's `whileInView` requires client-side rendering.
- **Status:** Open
- **Verification method:** Bundle analysis with `@next/bundle-analyzer`

### ARB-015: No error boundary
- **Category:** Reliability
- **Severity:** Low
- **Impact:** If a client component throws during render, the user sees a blank page instead of a fallback.
- **Recommended solution:** Add a Next.js `error.tsx` boundary that displays a branded error message.
- **Status:** Open
- **Verification method:** Trigger a render error and verify fallback displays
# Arablaq Media — Continuous Improvement Process

## Current Project Quality Baseline

**Last audited:** 2026-01-29
**Overall status:** Production ready with minor recommendations

### Baseline metrics
| Metric | Value | Target | Status |
|---|---|---|---|
| ESLint errors | 0 | 0 | Pass |
| TypeScript errors | 0 | 0 | Pass |
| WCAG 2.2 AA contrast | All text passes | 4.5:1 normal, 3:1 large | Pass |
| Touch target minimum | 44×44px | 44×44px | Pass |
| Horizontal scroll (320–1920px) | None | 0px | Pass |
| Broken images | 0 | 0 | Pass |
| Missing alt text | 0 | 0 | Pass |
| Canonical URL | Present | Present | Pass |
| Sitemap | Present | Present | Pass |
| robots.txt | Present | Present | Pass |
| JSON-LD structured data | Present | Present | Pass |
| Security headers | Configured | Configured | Pass |
| rel="noopener" on _blank | All links | 100% | Pass |

---

## Audit Categories

1. **Codebase architecture** — component organisation, dead code, TypeScript quality, server/client boundaries
2. **UI/UX quality** — visual hierarchy, navigation, content readability, CTA visibility, mobile experience
3. **Accessibility** — WCAG 2.2 AA, keyboard navigation, screen-reader compatibility, focus management
4. **Responsive behaviour** — 320px to 1920px, no horizontal scroll, no text clipping
5. **Performance** — Core Web Vitals (LCP, INP, CLS), image optimisation, JS bundle size
6. **SEO** — meta tags, canonical, sitemap, robots, structured data, heading hierarchy
7. **Conversion** — hero value proposition, CTA clarity, contact friction
8. **Integration reliability** — Instagram, YouTube, WhatsApp, external links
9. **Security** — dependency vulnerabilities, external link security, security headers

---

## Audit Procedures

### Every code change
```bash
bun run lint          # ESLint
bunx tsc --noEmit     # TypeScript type check
bun run scripts/qa-check.ts  # Full automated QA suite
```

### Every pull request
```bash
bun run lint
bunx tsc --noEmit
bun run build         # Production build
bun run scripts/qa-check.ts
```

### Weekly
- Dependency audit: `bun audit`
- Broken link check: verify all external URLs return 200
- Image integrity: verify all local images load

### Monthly
- Full WCAG accessibility audit (manual + automated)
- Responsive audit at 320, 375, 430, 768, 1024, 1440, 1920px
- Core Web Vitals review
- SEO audit (meta tags, sitemap, structured data)
- Security review (dependencies, headers, external links)

### After major changes
- Full responsive audit
- Integration verification (Instagram embeds, YouTube links, WhatsApp CTAs)
- Performance measurement

---

## Quality Standards

| Standard | Requirement |
|---|---|
| WCAG 2.2 AA | All text contrast ≥ 4.5:1 (normal) or 3:1 (large) |
| Touch targets | Minimum 44×44 CSS pixels |
| Horizontal scroll | 0px at all viewport widths 320–1920px |
| Alt text | All `<img>` and `<Image>` must have alt attribute |
| External links | All `target="_blank"` must have `rel="noopener noreferrer"` |
| Heading hierarchy | Exactly one `<h1>`, no skipped levels |
| Focus indicators | Visible `:focus-visible` on all interactive elements |
| Reduced motion | All animations respect `prefers-reduced-motion` |
| CLS | ≤ 0.1 |
| LCP | ≤ 2.5s (lab) |
| INP | ≤ 200ms |

---

## Testing Commands

```bash
# Lint
bun run lint

# Type check
bunx tsc --noEmit

# Production build
bun run build

# Full automated QA suite
bun run scripts/qa-check.ts

# Dev server
bun run dev
```

---

## Known Limitations

1. **Instagram embed iframes** — The Instagram modal loads an iframe from Instagram's embed endpoint. If Instagram is down or the user has network issues, the iframe may not load. The modal itself remains functional with an "Open on IG" fallback link.

2. **No backend/form submission** — The contact section uses WhatsApp deep links instead of a server-side form. There is no database or API for storing enquiries.

3. **No real-user monitoring (RUM)** — Core Web Vitals are measured in the lab (browser automation), not via field data from real users. Field data requires deploying with a RUM service (e.g., Vercel Analytics, Google Analytics 4).

4. **No automated visual regression testing** — The project does not currently have visual regression tests (e.g., Playwright snapshot tests). This could be added as a future improvement.

5. **Single-page site** — All content is on one route (`/`). If the site expands to multiple pages, the sitemap and navigation will need updating.

---

## Outstanding Issues

See `docs/IMPROVEMENT_BACKLOG.md` for the complete list of outstanding issues and their status.

---

## Improvement Backlog

See `docs/IMPROVEMENT_BACKLOG.md`.

---

## Audit Frequency

| Frequency | Audit | Owner |
|---|---|---|
| Every code change | Lint, typecheck, QA script | Developer |
| Every PR | Above + build + accessibility | Reviewer |
| Weekly | Dependencies, broken links, image integrity | Developer |
| Monthly | Full UI/UX, SEO, a11y, security audit | Senior engineer |
| After major changes | Responsive + integration verification | Developer |

---

## Criteria for Closing an Issue

An issue is considered resolved when:
1. The code change is implemented and committed.
2. `bun run lint` passes with 0 errors.
3. `bunx tsc --noEmit` passes with 0 errors.
4. `bun run scripts/qa-check.ts` passes all checks.
5. The change is verified in the browser at relevant viewport widths.
6. The corresponding backlog item is updated with status "Resolved" and verification method.
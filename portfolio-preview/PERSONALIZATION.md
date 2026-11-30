# Personalization and verification report

Updated on 14 December 2026. All work is in the existing checkout; no commit or push was made.

## Content

Ishwar Suthar's identity, GitHub handle, Gmail and IIT email, education, three AI/ML projects, technical skills, campus responsibilities and LeetCode milestone are sourced from the supplied resume. Education is included in About to preserve section ordering. The original employment entries are replaced by explicitly labeled campus leadership, without invented dates. Metadata, JSON-LD, command-menu links, contact recipient, activity account, footer and favicon are personalized.

## Design and behavior

Both CSS files, the 715px container, navigation structure, project grid, timeline row styling, fonts, theme tokens, UI primitives, Framer Motion settings, Lenis implementation, cursor, magnetic buttons and interactive dot field are unchanged. A one-line mounted-state guard fixes a theme icon hydration mismatch found during browser testing; the existing theme reveal is unchanged. Small rendering guards allow missing dates and URLs without fabricated values or dead project anchors.

The visible page height changes with the amount of verified content (three campus roles, one achievement and a larger skills list); the original spacing, classes and section order remain intact. The optional GitHub Activity section retains its original hide-on-failure behavior.

## Assets

- Added an unchanged copy of the supplied PDF as `public/resume-ishwar.pdf`; SHA-256 matches the original.
- Added `avatar-initials.svg`, `avatar-placeholder.svg` and `project-placeholder.svg` as neutral placeholders.
- Replaced favicon content and the Open Graph preview with Ishwar's identity.
- Removed the old owner's portrait/avatar, company logos, project screenshots and unused personal image from public output. Git history retains the originals.
- Preserved both interaction audio assets.

## Checks

- Development server and all three pages checked in the browser.
- Desktop visual comparison with the supplied live reference; tablet 768px and mobile 390px/320px checks.
- No horizontal document overflow or unloaded images in the tested layouts.
- Theme toggle and D shortcut; Ctrl+K command menu; personalized project command navigation; Escape dismissal.
- Project search by technology, empty state and clear action.
- Mobile menu and floating search, avatar switch, sound toggle and navigation.
- Invalid email keeps submission disabled. Without SMTP, valid input returns a configuration error, not a false success. No email was sent.
- GitHub profile resolves; email links use the two resume addresses. Mail delivery cannot be verified without SMTP.
- Missing GitHub token follows the original hidden-activity fallback; live contribution data is not verified.
- Source scan found no former-owner personal references in application content, README or package metadata. Original Git remote/history and checkout folder name are intentionally preserved.
- All referenced local content assets exist; dependency versions and lockfile records are unchanged (only the root package name changed).
- `git diff --check` passed. Build and production smoke-check results are recorded below once completed.

## Before deployment

Set `NEXT_PUBLIC_SITE_URL` to the real public origin and configure SMTP variables documented in README. Add server-only `GITHUB_TOKEN` if the activity graph is wanted; optionally configure Upstash for distributed rate limiting. Missing photo, project screenshots/URLs, LinkedIn URL and campus dates are intentionally placeholders or omitted, as requested. Do not add fake credentials.

The existing lint script invokes unsupported `next lint`; no ESLint configuration or new dependencies were introduced. The production build includes TypeScript validation.

## Changed files

- `README.md`
- `app/api/contact/route.ts`
- `app/api/github/route.ts`
- `app/contact/page.tsx`
- `app/favicon/route.ts`
- `app/layout.tsx`
- `app/projects/page.tsx`
- `components/common/command-menu.tsx`
- `components/common/theme-toggle.tsx`
- `components/contact/contact-page.tsx`
- `components/home/avatar-switch.tsx`
- `components/home/connect.tsx`
- `components/home/cta.tsx`
- `components/home/experience.tsx`
- `components/home/hero.tsx`
- `components/home/milestones.tsx`
- `components/layout/footer.tsx`
- `components/projects/project-card.tsx`
- `components/projects/project-list.tsx`
- `components/structured-data.tsx`
- `lib/content/experience.ts`
- `lib/content/milestones.ts`
- `lib/content/profile.ts`
- `lib/content/projects.ts`
- `lib/content/site.ts`
- `lib/content/stack.ts`
- `package-lock.json`
- `package.json`
- `public/GHRTT.jpeg`
- `public/Mahabharat.jpg`
- `public/avatar-initials.svg`
- `public/avatar-placeholder.svg`
- `public/facedemo.jpeg`
- `public/favicon.svg`
- `public/icop.png`
- `public/kova.png`
- `public/metamex.png`
- `public/paper.png`
- `public/portfolio-web-preview.png`
- `public/pratham.png`
- `public/project-placeholder.svg`
- `public/resume-ishwar.pdf`
- `public/stealth.jpeg`

## Final production results

- `npm run build`: PASS (exit 0), including compilation, TypeScript validation, all 11 generated pages, optimization and build traces.
- `npm start`: PASS; production server started at http://localhost:3000.
- HTTP 200: home, projects, contact, resume, favicon, all placeholder images, social preview, both sound assets, robots and sitemap.
- All 24 internal URLs/assets referenced by the rendered pages returned HTTP 200.
- Served resume bytes match the copied original. JSON-LD parses and contains Ishwar's name. Rendered pages contain no former-owner identity matches.
- Invalid contact API input returns HTTP 400.
- A fresh production browser loaded the personalized homepage. Browser access then became unavailable, preventing the final production-console verification. Earlier development-browser checks verified functionality and responsive layouts; the recorded console hydration error preceded the one-line fix, with no later instance observed in that session.
- Deployment still requires the real canonical origin and SMTP configuration. Optional GitHub activity requires its server-only token.

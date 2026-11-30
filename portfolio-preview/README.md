# Ishwar Suthar — Portfolio

Personal portfolio based on the supplied resume: B.Tech Bioengineering at IIT Jodhpur (2024–2028), web development and AI/ML projects.

## Development

```sh
npm ci
npm run dev
npm run build
npm start
npx tsc --noEmit
```

Next.js 15 App Router, React 19, Tailwind CSS v4, Framer Motion, Lenis and Nodemailer. The original 715px layout, typography, themes, component classes, section order, cursor effects, animated dots, magnetic buttons, avatar switch, command menu, search, sound and scrolling implementations are retained.

## Content and placeholders

- `lib/content/profile.ts`: identity, bio, education, contact details, social links and resume path.
- `lib/content/experience.ts`: documented campus responsibilities; dates are optional. These are not employment claims. Hover a role for its description.
- `lib/content/projects.ts`: three resume projects. Add verified `links.website` / `links.github` and screenshots here. No project is falsely marked live. Without links, command-menu selections navigate to the project entry.
- `lib/content/stack.ts`: resume skills, including technologies explicitly used in projects.
- `lib/content/milestones.ts`: the LeetCode milestone.
- `lib/content/site.ts`: metadata, canonical URL, areas of focus and footer.
- `public/resume-ishwar.pdf`: unchanged copy of the supplied resume. It includes the contact information present in the original PDF.

The initials avatar, photo silhouette and project preview are neutral placeholders. Replace `public/avatar-initials.svg`, `public/avatar-placeholder.svg` and `public/project-placeholder.svg` (or update the content paths) when real assets are available. Update the avatar alt text and switch label in `profile.ts` when adding a photo. The social preview at `public/portfolio-web-preview.png` contains Ishwar's identity.

LinkedIn is intentionally inactive until `profile.linkedinUrl` is supplied. No booking URL was supplied, so the existing call buttons lead to Contact with the label “Get in touch.” Phone and age are not displayed on the site. Campus dates, project URLs and screenshots remain unspecified. No invented employers, dates, awards or certifications are displayed.

## Deployment configuration

Set environment variables in the host's settings or an untracked `.env.local`; never commit credentials.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your actual public origin, e.g. your eventual HTTPS domain. Required before deployment for canonical metadata, social images, sitemap and robots. Defaults to localhost for local work. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Existing contact form SMTP transport. Required for email delivery. |
| `SMTP_FROM` | Sender permitted by your SMTP provider; defaults to `SMTP_USER`. |
| `CONTACT_TO` | Optional recipient override; defaults to Ishwar's Gmail address. |
| `GITHUB_TOKEN` | Optional **server-only** GitHub token for the contribution graph. Never use a `NEXT_PUBLIC_` token. |
| `GITHUB_USERNAME` | Optional override; defaults to `ishwarsuthar18`. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Optional distributed rate limiting. Existing `KV_REST_API_URL` / `KV_REST_API_TOKEN` aliases also work. |
| `ALLOWED_ORIGINS` | Optional comma-separated extra origins for the GitHub endpoint. |

Without SMTP, the form returns a configuration error; it does not report successful delivery. Direct email links remain usable. Without a GitHub token, the Activity section follows the original behavior and hides itself. Without Upstash, the existing per-instance in-memory rate limiter remains active.

## Controls

- Ctrl+K / Command+K opens command search.
- D toggles light/dark appearance outside text inputs.
- Header and command-menu controls toggle interface sound (enabled by default in the original implementation).
- Project search matches names, descriptions and technologies.

The existing `npm run lint` command uses `next lint`, which is not supported by this Next.js version. Use the production build and `npx tsc --noEmit` for the available type checks; ESLint is not configured in this repository.

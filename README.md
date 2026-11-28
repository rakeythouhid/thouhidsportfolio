# Md. Thouhidul Islam Apurbo — Portfolio

A minimal, Apple-inspired personal portfolio website built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Project Architecture

```text
src/
  components/   # Reusable UI primitives (ProfilePhoto, ProjectModal, ProjectVisual, Reveal, SectionHeader, CvModal)
  data/         # Editable content files (profile.ts, skills.ts, projects.ts, achievements.ts, education.ts, navigation.ts)
  hooks/        # Custom hooks (useActiveSection, useScrollPosition)
  sections/     # Page sections (Navbar, Hero, About, Skills, Projects, Achievements, Education, Contact, Footer)
  types/        # TypeScript interfaces
  utils/        # Utility helpers (cn.ts, email.ts)
public/
  favicon.svg   # Brand monogram favicon
  og-preview.svg# Open Graph social preview card
  robots.txt    # Search engine crawling rules
  sitemap.xml   # Sitemap (update domain after deployment)
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Customizing Content

All personal data is separated from presentation components inside `src/data/`:

- **Personal info, portrait photo, CV & email**: Edit `src/data/profile.ts`.
  - Add your portrait photo to `src/assets/` or `public/` and update `profileImageUrl`.
  - Add your CV PDF to `public/cv/` and update `cvUrl`.
- **Technical skills**: Edit `src/data/skills.ts` and set `confirmed: true` for verified technologies.
- **Projects**: Edit `src/data/projects.ts` to add repository links, live demos, and screenshots.
- **Achievements & Education**: Edit `src/data/achievements.ts` and `src/data/education.ts`.

## EmailJS Contact Form Setup

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Add your EmailJS credentials in `.env.local`:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
3. In Vercel, add the same three variables under **Project Settings → Environment Variables**.

## Deploying to Vercel & Custom Domain

1. Push this repository to GitHub (`github.com/rakeythouhid`).
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite (`vercel.json` is preconfigured for SPA routing and security headers).
4. Connect your personal domain (e.g., `thouhidulapurbo.com`, `thouhidrakey.com`, or `apurbo.dev`) in **Vercel Project Settings → Domains**, then update the domain URL in `public/robots.txt` and `public/sitemap.xml`.

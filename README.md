# David Freixes · Portfolio

My personal website and CV, live at **[dfreixes.vercel.app](https://dfreixes.vercel.app)**.
Available in English, Spanish, French and German.

## Stack

- **Next.js 16** (Pages Router) with built-in i18n routing
- **TypeScript**, **Tailwind CSS 4** and **Framer Motion**
- **next-intl** for UI copy, plus typed data files for experience, projects and studies
- **GitHub GraphQL API** for the contribution chart, served through a cached API route
- Deployed on **Vercel**

## Project structure

```
pages/              routes (/, /experience, /projects, /studies, /contact) and the GitHub API route
client/             page sections and shared layout (header, footer, SEO)
data/               experience, projects and studies, one array per locale
public/locales/     UI copy per section and locale
public/cv/          downloadable CV (PDF)
scripts/cv/cv.html  source of the CV PDF
lib/github/         GitHub GraphQL client and contributions query
```

See [docs/TRANSLATIONS.md](docs/TRANSLATIONS.md) for how translations are organised.

## Running locally

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

The GitHub activity chart needs a token in `.env.local`:

```bash
GITHUB_TOKEN=github_pat_...   # fine-grained token, no extra permissions needed for public contributions
GITHUB_USERNAME=davidfreixes  # optional, defaults to davidfreixes
```

## Updating the CV

1. Edit `data/experience.ts` and `data/studies.ts` (all four locales).
2. Edit `scripts/cv/cv.html` to match.
3. Regenerate the PDF with headless Chrome:

```bash
chrome --headless=new --no-pdf-header-footer --print-to-pdf=public/cv/david-freixes-cv.pdf scripts/cv/cv.html
```

## Security

Security headers (CSP, frame protection, referrer and permissions policies) are set in `next.config.ts`.
If you add a third-party script, image or form endpoint, add its origin to the CSP there.

## Contact

[LinkedIn](https://www.linkedin.com/in/david-freixes) · [GitHub](https://github.com/davidfreixes) · dfreixes32@gmail.com

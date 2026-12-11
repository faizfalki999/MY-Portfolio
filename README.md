# Faiz — Portfolio & Creator Site

Faiz's portfolio, built with **Next.js** (App Router, TypeScript) and **Tailwind CSS 4**. Every page is generated as static HTML at build time, and the site deploys to Vercel.

---

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000, reloads as you edit
npm run build    # production build; fails on type errors
npm run start    # serve the production build
```

---

## Where things live

```text
src/
├── app/
│   ├── layout.tsx              # <html>, fonts (Inter, Kanit, Caveat), page title
│   ├── globals.css             # Tailwind theme (colours, fonts) + custom CSS
│   ├── page.tsx                # Home page: Home, Projects, About, Contact tabs
│   └── projects/[slug]/page.tsx  # The one template for every case study page
│
├── components/
│   ├── Tabs.tsx                # Header, nav and tab switching (follows the URL: /#projects)
│   ├── ProjectCard.tsx         # A card on the Projects tab
│   ├── Lightbox.tsx            # Full-screen image viewer on case study pages
│   ├── SiteFooter.tsx          # Quote footer
│   └── icons.tsx               # SVG icons
│
└── data/                       # ← edit content here
    ├── site.ts                 # Name, WhatsApp, CV, social links, About details
    ├── projects.ts             # Project cards, in display order
    ├── caseStudies.ts          # Case study pages, one per project
    └── types.ts                # The shape of each data entry

public/assets/                  # Images and the CV, served from /assets/...
```

---

## Common edits

### Add a project

1. Put its screenshots in `public/assets/images/<project>/` (for example `cover.png`, `gallery-1.png`).
2. Add a card to `src/data/projects.ts`. Set `link: "/projects/<slug>"` to point it at its case study, and `liveSite` to link the live website.
3. Add a case study to `src/data/caseStudies.ts` with the same `slug`. The page `/projects/<slug>` is created automatically from the template; `types.ts` lists every field.

The first project in `projects.ts` is the one featured on the Home tab, and the "Projects Completed" count updates by itself.

### Change contact details or social links

Edit `src/data/site.ts`.

---

## Old links

The site used to be plain HTML. `next.config.ts` redirects the old addresses, so links shared before the move still work:

- `/projects/nuvera.html` → `/projects/nuvera` (same for every case study)
- `/index.html` → `/`
- `/public/projects/nuvera/...` → the Nuvera images

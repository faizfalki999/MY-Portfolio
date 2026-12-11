/** A card on the Projects tab. */
export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  /** "Live", "In Progress", "Coming Soon", or any other label (shown in blue). */
  badgeText?: string;
  /** Show the card greyed out behind a badge overlay. */
  comingSoon?: boolean;
  inProgress?: boolean;
  image?: string;
  /** Second screenshot shown when the card is hovered. */
  hoverImage?: string;
  /** Case study page ("/projects/<slug>") or an external URL. */
  link?: string;
  /** External link shown next to the main button, e.g. the live site. */
  liveSite?: string;
  /** Label for liveSite; defaults to "Live". */
  liveLabel?: string;
};

type Image = { src: string; alt: string };

/** A case study page at /projects/<slug>. */
export type CaseStudy = {
  slug: string;
  title: string;
  metaDescription: string;
  /** Small pill above the title, e.g. "E-Commerce Case Study • Shopify". */
  category: string;
  badge: string;
  headline: string;
  client: { name: string; line: string; note: string };
  role: { title: string; line: string };
  status: { title: string; line: string };
  /** Live site (or source code) link. Leave out and set `availability` when there is none. */
  /** `button` overrides the header button text (default "Live Site" or "GitHub"). */
  live?: { url: string; label: string; note: string; heading?: string; button?: string };
  availability?: { title: string; note: string };
  cover: Image & { label: string };
  backgroundTitle: string;
  background: string[];
  highlights: { tag: string; title: string; text: string }[];
  techStack: string[];
  galleryIntro: string;
  gallery: (Image & { tag: string; title: string; text: string })[];
  cta: { kicker: string; title: string; text: string; label: string; url?: string };
};

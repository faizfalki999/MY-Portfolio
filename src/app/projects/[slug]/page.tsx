import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LightboxProvider, { LightboxTrigger } from "@/components/Lightbox";
import SiteFooter from "@/components/SiteFooter";
import { badgeStyle } from "@/components/ProjectCard";
import { ArrowLeft, ArrowRight, ExternalIcon, ZoomIcon } from "@/components/icons";
import { CASE_STUDIES, getCaseStudy } from "@/data/caseStudies";
import { SITE } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

// Every case study is built as a static page; unknown slugs are a 404.
export const dynamicParams = false;
export const generateStaticParams = () => CASE_STUDIES.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — Case Study | Faiz`,
    description: cs.metaDescription,
    openGraph: { title: cs.title, description: cs.metaDescription, images: [cs.cover.src] },
  };
}

/** Accent colours for the highlight cards, in order (full class names so Tailwind can find them). */
const ACCENTS = [
  { text: "text-purple-400", dot: "bg-purple-400/80" },
  { text: "text-blue-400", dot: "bg-blue-400/80" },
  { text: "text-emerald-400", dot: "bg-emerald-400/80" },
  { text: "text-amber-400", dot: "bg-amber-400/80" },
  { text: "text-pink-400", dot: "bg-pink-400/80" },
  { text: "text-cyan-400", dot: "bg-cyan-400/80" },
];

const SectionLabel = ({ dot, children }: { dot: string; children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-textSecondary font-semibold mb-3">
    <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
    <span>{children}</span>
  </div>
);

const MetaLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="text-xs uppercase tracking-widest text-textMuted font-medium">{children}</span>
);

export default async function CaseStudyPage({ params }: Props) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();

  const isGitHub = !!cs.live?.url.includes("github.com");
  const ctaUrl = cs.cta.url ?? cs.live?.url ?? SITE.whatsappUrl;
  const coverCaption = cs.live && !isGitHub ? cs.live.label : cs.title;

  return (
    <LightboxProvider>
      <div className="flex-grow w-full max-w-[1400px] mx-auto px-4 md:px-8 py-4 flex flex-col justify-between">
        {/* 1. HEADER */}
        <header className="flex items-center justify-between border border-lightBorder rounded-2xl px-6 py-4 bg-darkCard/30 backdrop-blur-md z-30 mb-8">
          <Link href="/" className="flex items-center gap-2 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/images/logo.svg" alt="Faiz Logo" className="w-8 h-8 group-hover:scale-105 transition-transform duration-300" />
            <span className="font-display font-bold text-lg tracking-wider text-textPrimary group-hover:text-purple-400 transition-colors duration-300">FAIZ</span>
          </Link>

          <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium">
            <Link href="/#projects" className="inline-flex items-center gap-2 text-textSecondary hover:text-textPrimary transition-colors uppercase tracking-wider text-xs sm:text-sm">
              <ArrowLeft />
              <span>All Projects</span>
            </Link>
            {cs.live && (
              <a
                href={cs.live.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 border border-emerald-500/30 bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-300 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition-all"
              >
                <span>{cs.live.button ?? (isGitHub ? "GitHub" : "Live Site")} ↗</span>
              </a>
            )}
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-lightBorder hover:border-textPrimary/40 rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium uppercase tracking-widest text-textPrimary hover:bg-white/5 transition-all duration-300"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight />
            </a>
          </nav>
        </header>

        {/* 2. CASE STUDY */}
        <main className="flex-grow max-w-5xl mx-auto w-full">
          {/* Category & status */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="inline-flex items-center gap-2 border border-lightBorder bg-darkCard/30 backdrop-blur-md rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-textSecondary">
              <span className="w-2 h-2 rounded-full border border-emerald-400 bg-emerald-500/20" />
              <span>{cs.category}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className={`${badgeStyle(cs.badge)} border px-3 py-1 rounded-full uppercase tracking-widest font-medium`}>{cs.badge}</span>
            </div>
          </div>

          {/* Title */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-textPrimary uppercase leading-tight sm:leading-10 md:leading-none">{cs.title}</h1>
            <p className="text-lg sm:text-xl text-textSecondary font-light mt-3 leading-relaxed sm:leading-7">{cs.headline}</p>
          </div>

          {/* Metadata */}
          <div className="border border-lightBorder rounded-2xl bg-darkCard/25 p-6 mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-lightBorder">
              <div className="flex flex-col gap-1 pr-4">
                <MetaLabel>Client</MetaLabel>
                <span className="text-sm font-semibold text-textPrimary">{cs.client.name}</span>
                <span className="text-xs text-textSecondary font-light">{cs.client.line}</span>
                <span className="text-[11px] text-textMuted mt-1">{cs.client.note}</span>
              </div>

              <div className="flex flex-col gap-1 sm:pl-6 pr-4 pt-4 sm:pt-0">
                <MetaLabel>My Role</MetaLabel>
                <span className="text-sm font-semibold text-textPrimary">{cs.role.title}</span>
                <span className="text-xs text-textSecondary font-light">{cs.role.line}</span>
              </div>

              <div className="flex flex-col gap-1 lg:pl-6 pr-4 pt-4 sm:pt-0">
                <MetaLabel>Status</MetaLabel>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-sm font-semibold text-textPrimary">{cs.status.title}</span>
                </div>
                <span className="text-xs text-textSecondary font-light mt-1">{cs.status.line}</span>
              </div>

              {cs.live ? (
                <div className="flex flex-col gap-2 lg:pl-6 pt-4 sm:pt-0">
                  <MetaLabel>{cs.live.heading ?? "Live Website"}</MetaLabel>
                  <a
                    href={cs.live.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 hover:underline"
                  >
                    <span>{cs.live.label}</span>
                    <ExternalIcon />
                  </a>
                  <span className="text-[11px] text-textMuted">{cs.live.note}</span>
                </div>
              ) : (
                cs.availability && (
                  <div className="flex flex-col gap-1 lg:pl-6 pt-4 sm:pt-0">
                    <MetaLabel>Availability</MetaLabel>
                    <span className="text-sm font-semibold text-textPrimary">{cs.availability.title}</span>
                    <span className="text-[11px] text-textMuted mt-1">{cs.availability.note}</span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Cover */}
          <div className="mb-12">
            <div className="border border-lightBorder rounded-2xl bg-darkCard/20 p-2 sm:p-3 overflow-hidden group">
              <LightboxTrigger
                src={cs.cover.src}
                alt={cs.cover.alt}
                className="wireframe-box w-full aspect-[16/10] rounded-xl relative flex items-center justify-center overflow-hidden cursor-pointer"
              >
                <Image
                  src={cs.cover.src}
                  alt={cs.cover.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 1000px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-xs border border-lightBorder px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider text-textSecondary flex items-center gap-1.5 opacity-90">
                  <ZoomIcon />
                  <span>Click to Expand Cover</span>
                </span>
              </LightboxTrigger>
              <div className="px-3 py-3 flex items-center justify-between text-xs text-textSecondary border-t border-lightBorder/50 mt-2">
                <span className="font-medium text-textPrimary uppercase tracking-wider">{cs.cover.label}</span>
                <span className="font-mono text-textMuted text-[11px]">{coverCaption}</span>
              </div>
            </div>
          </div>

          {/* Background */}
          <div className="border border-lightBorder rounded-2xl bg-darkCard/20 p-6 md:p-8 mb-12">
            <SectionLabel dot="bg-blue-500">Background &amp; Challenge</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-textPrimary uppercase mb-4">{cs.backgroundTitle}</h2>
            <div className="space-y-4 text-textSecondary font-light leading-relaxed text-base">
              {cs.background.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="mb-12">
            <SectionLabel dot="bg-purple-500">Scope of Work</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-textPrimary uppercase mb-6">Key Implementation Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {cs.highlights.map((h, i) => {
                const accent = ACCENTS[i % ACCENTS.length];
                return (
                  <div key={h.title} className="border border-lightBorder rounded-2xl bg-darkCard/20 p-5 flex flex-col gap-3 hover:border-textSecondary/25 transition-all">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs uppercase tracking-widest font-mono ${accent.text} font-semibold`}>
                        [{String(i + 1).padStart(2, "0")}] {h.tag}
                      </span>
                      <span className={`w-2 h-2 rounded-full ${accent.dot}`} />
                    </div>
                    <h3 className="text-lg font-medium text-textPrimary">{h.title}</h3>
                    <p className="text-sm text-textSecondary font-light leading-relaxed">{h.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tech stack */}
          <div className="border border-lightBorder rounded-2xl bg-darkCard/20 p-6 md:p-8 mb-12">
            <SectionLabel dot="bg-amber-500">Technology Framework</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-textPrimary uppercase mb-4">Tech Stack &amp; Tools</h2>
            <div className="flex flex-wrap gap-2.5">
              {cs.techStack.map((t) => (
                <span key={t} className="px-4 py-2 rounded-xl border border-lightBorder bg-darkCard/40 text-xs sm:text-sm font-medium text-textPrimary uppercase tracking-wider">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Gallery */}
          <div className="mb-12">
            <SectionLabel dot="bg-emerald-500">Visual Documentation</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-textPrimary uppercase mb-2">Project Gallery</h2>
            <p className="text-textSecondary text-sm sm:text-base font-light mb-6">{cs.galleryIntro}</p>
            <div className={`grid grid-cols-1 ${cs.gallery.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"} gap-6`}>
              {cs.gallery.map((g) => (
                <LightboxTrigger key={g.src} src={g.src} alt={g.alt} className="gallery-item group">
                  <span className="gallery-thumb-box block">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 330px, 100vw" className="gallery-thumb-img" />
                    <span className="gallery-hover-tag">
                      <span className="zoom-icon-badge">⌕</span>
                      <span className="zoom-text">View Image</span>
                    </span>
                  </span>
                  <span className="gallery-meta">
                    <span className="gallery-category-tag">{g.tag}</span>
                    <span className="gallery-title">{g.title}</span>
                    <span className="text-xs text-textSecondary font-light mt-1">{g.text}</span>
                  </span>
                </LightboxTrigger>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="border border-emerald-500/20 rounded-2xl bg-emerald-950/20 p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
            <div className="flex flex-col gap-1 text-center sm:text-left">
              <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">{cs.cta.kicker}</span>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-textPrimary uppercase">{cs.cta.title}</h3>
              <p className="text-sm text-textSecondary font-light">{cs.cta.text}</p>
            </div>
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-6 py-3.5 rounded-xl uppercase tracking-wider text-xs sm:text-sm transition-colors whitespace-nowrap shadow-lg shadow-emerald-950/50"
            >
              <span>{cs.cta.label}</span>
            </a>
          </div>

          {/* Footer navigation */}
          <div className="flex items-center justify-between border-t border-lightBorder/60 pt-8 pb-4 text-xs uppercase tracking-wider">
            <Link href="/#projects" className="text-textSecondary hover:text-white flex items-center gap-2 transition-colors">
              <span>← Back to All Projects</span>
            </Link>
            <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-textSecondary hover:text-white flex items-center gap-2 transition-colors">
              <span>Discuss a Project →</span>
            </a>
          </div>
        </main>

        <SiteFooter />
      </div>
    </LightboxProvider>
  );
}

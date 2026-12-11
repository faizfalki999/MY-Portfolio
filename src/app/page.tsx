import Image from "next/image";
import TabShell, { TabButton } from "@/components/Tabs";
import ProjectCard from "@/components/ProjectCard";
import SiteFooter from "@/components/SiteFooter";
import { ArrowRight, DownloadIcon, InstagramIcon, WhatsAppIcon, CodeIcon, UsersIcon, SOCIAL_ICONS } from "@/components/icons";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

/* ---------------------------------------------------------------- shared bits */

function SectionIntro({ dot, kicker, title, text }: { dot: string; kicker: string; title: string; text: string }) {
  return (
    <div className="text-left max-w-4xl mx-auto mb-10">
      <div className="inline-flex items-center gap-2 border border-lightBorder bg-darkCard/30 rounded-full px-4 py-2 text-xs uppercase tracking-widest text-textSecondary mb-4">
        <span className={`w-2 h-2 rounded-full border ${dot}`} />
        <span>{kicker}</span>
      </div>
      <h2 className="text-4xl sm:text-5xl font-black font-display text-textPrimary uppercase">{title}</h2>
      <p className="text-textSecondary mt-2 text-base font-light">{text}</p>
    </div>
  );
}

const CardLabel = ({ dot, children }: { dot: string; children: React.ReactNode }) => (
  <div className="flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-widest text-textSecondary font-semibold">
    <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
    <span>{children}</span>
  </div>
);

const ComingSoonBox = ({ className = "" }: { className?: string }) => (
  <div className={`py-8 text-center border border-lightBorder border-dashed rounded-xl bg-darkCard/5 my-auto ${className}`}>
    <span className="text-xs uppercase tracking-widest text-textMuted font-medium">Coming Soon</span>
  </div>
);

const homeCardButton =
  "inline-flex items-center gap-2 text-xs uppercase tracking-widest text-textSecondary hover:text-white transition-colors mt-6 pt-2 border-t border-lightBorder/50 w-full justify-between";

const homeCard = "border border-lightBorder rounded-2xl bg-darkCard/10 p-5 flex flex-col justify-between hover:border-textSecondary/25 transition-all";

/* ---------------------------------------------------------------- Home tab */

function HomeTab() {
  const metrics = [
    { value: PROJECTS.length > 0 ? `${PROJECTS.length}+` : "0", label: "Projects Completed", Icon: CodeIcon, tint: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
    { value: SITE.followers, label: "Followers Across Platforms", Icon: UsersIcon, tint: "text-purple-300 bg-purple-500/10 border-purple-500/20" },
  ];
  const featured = PROJECTS[0];

  return (
    <>
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 relative">
        <div className="lg:col-span-7 flex flex-col items-start gap-5 relative z-10 text-left">
          <div className="inline-flex items-center gap-2 border border-lightBorder bg-darkCard/30 backdrop-blur-md rounded-full px-4 py-2 text-xs uppercase tracking-widest text-textSecondary">
            <span className="w-2 h-2 rounded-full border border-purple-400 bg-purple-500/20" />
            <span>{SITE.badge}</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] sm:leading-none font-display">
            Hi, I&apos;m <span className="text-textSecondary">{SITE.name}</span>
          </h1>

          <p className="text-xl sm:text-2xl text-textSecondary font-light max-w-2xl leading-relaxed sm:leading-8">
            I build websites, software &amp; brands <br className="hidden sm:inline" />
            that <span className="text-textPrimary font-normal border-b border-zinc-700 pb-0.5">make an impact.</span>
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-2">
            <TabButton
              tab="projects"
              className="inline-flex items-center gap-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl px-7 py-4 text-sm font-medium uppercase tracking-wider transition-colors duration-200"
            >
              <span>View My Work</span>
              <ArrowRight />
            </TabButton>
            <a
              href={SITE.cvFile}
              download="Faiz_CV.docx"
              className="inline-flex items-center gap-2 border border-lightBorder hover:border-textPrimary/40 rounded-xl px-7 py-4 text-sm font-medium uppercase tracking-wider text-textPrimary hover:bg-white/5 transition-all duration-200"
            >
              <span>Download CV</span>
              <DownloadIcon />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
          <div className="relative w-[280px] sm:w-[360px] md:w-[420px] h-[340px] sm:h-[420px] md:h-[480px] flex items-center justify-center">
            <div className="absolute inset-0 bg-purple-600/15 blur-3xl pointer-events-none rounded-full" />
            <div className="relative w-full h-full group flex items-end justify-center">
              <Image
                src={SITE.heroImage}
                alt={SITE.name}
                fill
                priority
                sizes="(min-width: 768px) 420px, (min-width: 640px) 360px, 280px"
                className="object-contain object-bottom drop-shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#09090B] via-[#09090B]/30 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-linear-to-r from-[#09090B]/50 via-transparent to-[#09090B]/50 pointer-events-none" />
            </div>
            <div className="absolute -top-4 -right-6 sm:-right-10 md:-right-12 flex flex-col items-center z-20 pointer-events-none">
              <span className="font-handwritten text-lg sm:text-2xl text-purple-300 -rotate-12 select-none leading-none sm:leading-8">
                Turning ideas
                <br />
                &nbsp;&nbsp;into reality
              </span>
              <svg className="w-10 h-10 text-purple-400/80 -mt-1 ml-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 40 40" aria-hidden="true">
                <path d="M10,5 C15,12 25,12 20,22 C18,26 12,25 15,32 M15,32 L20,29 M15,32 L11,28" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="border border-lightBorder rounded-2xl bg-darkCard/20 p-6 md:p-8 mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-lightBorder">
          {metrics.map((m, i) => (
            <div key={m.label} className={`flex items-center gap-4 pl-0 ${i > 0 ? "md:pl-6" : "md:pl-4"} pt-4 md:pt-0`}>
              <div className={`w-12 h-12 rounded-full flex-shrink-0 border flex items-center justify-center ${m.tint}`}>
                <m.Icon />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-textPrimary">{m.value}</span>
                <span className="text-xs sm:text-sm text-textSecondary uppercase tracking-wider font-light leading-snug sm:leading-5">{m.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Four highlight cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* Featured project */}
        <div className={homeCard}>
          {featured ? (
            <>
              <div className="flex flex-col gap-4">
                <CardLabel dot="bg-blue-500">Featured Projects</CardLabel>
                <div className="wireframe-box w-full aspect-[16/10] rounded-xl relative flex items-center justify-center overflow-hidden">
                  {featured.image && <Image src={featured.image} alt={featured.title} fill sizes="(min-width: 1024px) 300px, 90vw" className="object-cover" />}
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-base sm:text-lg font-medium text-textPrimary">{featured.title}</h3>
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-textMuted font-light">{featured.tags.join(" • ")}</span>
                </div>
              </div>
              <TabButton tab="projects" className={homeCardButton}>
                <span>View Project</span>
                <ArrowRight />
              </TabButton>
            </>
          ) : (
            <div className="flex flex-col gap-4 h-full justify-between">
              <CardLabel dot="bg-blue-500">Featured Projects</CardLabel>
              <ComingSoonBox />
              <div />
            </div>
          )}
        </div>

        {/* Connect */}
        <div className="border border-lightBorder rounded-2xl bg-darkCard/10 p-5 flex flex-col gap-4 hover:border-textSecondary/25 transition-all">
          <CardLabel dot="bg-amber-500">Connect With Me</CardLabel>
          <div className="flex flex-col gap-2 flex-grow justify-center">
            {SITE.socialLinks.map((s) => {
              const social = SOCIAL_ICONS[s.name];
              return (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-lightBorder hover:border-textPrimary/40 rounded-xl p-3 bg-darkCard/25 hover:bg-white/5 transition-all text-sm group"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-lg border border-lightBorder bg-white/[0.03] flex items-center justify-center text-textSecondary transition-colors ${social?.hover ?? ""}`}>
                    {social && <social.Icon className="w-4 h-4 fill-current" />}
                  </span>
                  <span className="font-medium text-textSecondary group-hover:text-textPrimary transition-colors">{s.name}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-textMuted group-hover:text-textPrimary transition-colors" />
              </a>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- other tabs */

function ProjectsTab() {
  return (
    <>
      <SectionIntro dot="border-blue-400 bg-blue-500/20" kicker="My Works" title="Featured Projects" text="Here are the software tools, database designs, and platforms I have engineered." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
        {PROJECTS.length === 0 ? (
          <div className="col-span-full py-16 text-center border border-lightBorder border-dashed rounded-2xl bg-darkCard/10">
            <span className="text-xs uppercase tracking-widest text-textMuted font-medium">Coming Soon</span>
          </div>
        ) : (
          PROJECTS.map((p) => <ProjectCard key={p.id} project={p} />)
        )}
      </div>
    </>
  );
}

function AboutTab() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col lg:flex-row items-center gap-10 mb-12">
      <div className="flex-grow flex flex-col items-start gap-4 text-left">
        <div className="inline-flex items-center gap-2 border border-lightBorder bg-darkCard/30 rounded-full px-4 py-2 text-xs uppercase tracking-widest text-textSecondary">
          <span className="w-2 h-2 rounded-full border border-purple-400 bg-purple-500/20" />
          <span>About Faiz</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-black font-display uppercase text-textPrimary">Creator &amp; Builder</h2>
        <p className="text-textSecondary font-light leading-relaxed text-base sm:text-lg sm:leading-7">
          I&apos;m Faiz — a BS Artificial Intelligence graduate building projects for curiosity, learning, and opportunities.
        </p>
        <p className="text-textSecondary font-light leading-relaxed text-base">
          I create AI tools, websites, and digital experiments while trying to figure out life, grow my skills, and build a future I&apos;m proud of. This
          is my journey of building, learning, and becoming.
        </p>
        <div className="grid grid-cols-2 gap-4 w-full mt-4 border-t border-lightBorder pt-6 text-sm">
          <div>
            <span className="text-textMuted uppercase tracking-wider block text-xs">University Degree</span>
            <span className="text-textPrimary font-medium">{SITE.degree}</span>
          </div>
          <div>
            <span className="text-textMuted uppercase tracking-wider block text-xs">Location</span>
            <span className="text-textPrimary font-medium">{SITE.location}</span>
          </div>
        </div>
      </div>

      <div className="w-64 h-72 relative flex-shrink-0 group">
        <div className="absolute -inset-4 bg-purple-600/15 blur-3xl pointer-events-none rounded-full" />
        <div className="w-full h-full relative rounded-2xl overflow-hidden flex items-center justify-center border border-lightBorder bg-darkCard/10">
          <Image src={SITE.heroImage} alt={SITE.name} fill sizes="256px" className="object-contain object-bottom group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-linear-to-t from-[#09090B] via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function ContactTab() {
  return (
    <div className="max-w-xl mx-auto text-center flex flex-col gap-6 mb-12">
      <div className="inline-flex items-center gap-2 border border-lightBorder bg-darkCard/30 rounded-full px-4 py-2 text-xs uppercase tracking-widest text-textSecondary mx-auto">
        <span className="w-2 h-2 rounded-full border border-amber-400 bg-amber-500/20" />
        <span>Get In Touch</span>
      </div>
      <h2 className="text-4xl font-black font-display uppercase text-textPrimary">Let&apos;s Connect</h2>
      <p className="text-textSecondary font-light leading-relaxed text-sm sm:text-base sm:leading-6">
        Have an idea to build, a startup opportunity, or just want to chat about AI? Send me a message directly on WhatsApp or social channels!
      </p>

      <div className="flex flex-col gap-4 mt-4">
        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between border border-lightBorder hover:border-green-400/40 rounded-2xl p-5 bg-darkCard/20 hover:bg-green-500/5 transition-all text-left group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <WhatsAppIcon />
            </div>
            <div>
              <span className="font-bold text-textPrimary uppercase tracking-wider block text-base">Direct Chat</span>
              <span className="text-sm text-textSecondary font-light">Launch continuous text conversation instantly</span>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-textMuted group-hover:text-green-400 transition-colors" />
        </a>

        <a
          href={SITE.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between border border-lightBorder hover:border-pink-500/40 rounded-2xl p-5 bg-darkCard/20 hover:bg-pink-500/5 transition-all text-left group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center">
              <InstagramIcon />
            </div>
            <div>
              <span className="font-bold text-textPrimary uppercase tracking-wider block text-base">Instagram Direct</span>
              <span className="text-sm text-textSecondary font-light">Message me on social {SITE.instagram.handle}</span>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-textMuted group-hover:text-pink-400 transition-colors" />
        </a>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- page */

export default function HomePage() {
  return (
    <div className="flex-grow w-full max-w-[1400px] mx-auto px-4 md:px-8 py-4 flex flex-col justify-between">
      <TabShell
        panels={{
          home: <HomeTab />,
          projects: <ProjectsTab />,
          about: <AboutTab />,
          contact: <ContactTab />,
        }}
      />
      <SiteFooter decorations />
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/types";

const BADGE_STYLES: Record<string, string> = {
  "In Progress": "text-purple-300 bg-purple-950/80 border-purple-500/30",
  "Coming Soon": "text-amber-300 bg-amber-950/80 border-amber-500/30",
  Live: "text-emerald-300 bg-emerald-950/80 border-emerald-500/30",
};

export const badgeStyle = (badge?: string) =>
  badge ? BADGE_STYLES[badge] ?? "text-sky-300 bg-sky-950/80 border-sky-500/30" : "";

const CARD_IMAGE_SIZES = "(min-width: 1024px) 300px, (min-width: 768px) 45vw, 90vw";

export default function ProjectCard({ project }: { project: Project }) {
  const badge = badgeStyle(project.badgeText);

  // Greyed-out placeholder card
  if (project.inProgress || project.comingSoon) {
    return (
      <div className="border border-lightBorder rounded-2xl bg-darkCard/20 p-5 flex flex-col justify-between hover:border-textSecondary/25 transition-all relative overflow-hidden">
        <div className="absolute inset-0 bg-darkBg/60 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center gap-2">
          <span className={`text-xs uppercase tracking-widest ${badge} border px-3 py-1 rounded-full`}>{project.badgeText}</span>
          <span className="text-sm text-textPrimary font-medium uppercase tracking-widest">{project.title}</span>
        </div>
        <div className="flex flex-col gap-4 opacity-30 select-none">
          <div className="wireframe-box w-full aspect-[16/10] rounded-xl relative flex items-center justify-center" />
          <div>
            <h3 className="text-xl font-semibold text-textPrimary">{project.title}</h3>
            <p className="text-sm text-textSecondary font-light mt-1">{project.description}</p>
          </div>
        </div>
        <div className="mt-6 pt-3 border-t border-lightBorder/50 flex items-center justify-between text-xs text-textSecondary opacity-30">
          <span>{project.tags.join(" • ")}</span>
        </div>
      </div>
    );
  }

  const isExternal = !!project.link?.startsWith("http");
  const linkText = !isExternal ? "Case Study" : project.badgeText === "Live" ? "Visit Site" : "Details";
  const linkClass = "text-white hover:underline flex items-center gap-1 shrink-0 whitespace-nowrap";

  return (
    <div className="border border-lightBorder rounded-2xl bg-darkCard/20 p-5 flex flex-col justify-between hover:border-textSecondary/25 transition-all group">
      <div className="flex flex-col gap-4">
        <div className="wireframe-box w-full aspect-[16/10] rounded-xl relative flex items-center justify-center overflow-hidden">
          {project.image ? (
            <>
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes={CARD_IMAGE_SIZES}
                className={`object-cover transition-all duration-500 ${project.hoverImage ? "group-hover:opacity-0 group-hover:scale-105" : "group-hover:scale-105"}`}
              />
              {project.hoverImage && (
                <Image
                  src={project.hoverImage}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes={CARD_IMAGE_SIZES}
                  className="object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
              )}
            </>
          ) : (
            <span className="text-xs uppercase tracking-widest text-textMuted font-mono select-none">[{project.title}]</span>
          )}
          {project.badgeText && (
            <span className={`absolute top-3 right-3 text-[10px] uppercase tracking-widest ${badge} border px-2.5 py-0.5 rounded-full z-10 select-none`}>
              {project.badgeText}
            </span>
          )}
        </div>
        <div>
          <h3 className="text-xl font-semibold text-textPrimary">{project.title}</h3>
          <p className="text-sm text-textSecondary font-light mt-1">{project.description}</p>
        </div>
      </div>
      <div className="mt-6 pt-3 border-t border-lightBorder/50 flex items-center justify-between gap-3 text-xs text-textSecondary font-semibold uppercase tracking-wider">
        <span className="truncate">{project.tags.join(" • ")}</span>
        <div className="flex items-center gap-3 shrink-0">
          {project.liveSite && (
            <a href={project.liveSite} target="_blank" rel="noopener noreferrer" className="text-textSecondary hover:text-white transition-colors">
              {project.liveLabel ?? "Live"} ↗
            </a>
          )}
          {project.link &&
            (isExternal ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {linkText} →
              </a>
            ) : (
              <Link href={project.link} className={linkClass}>
                {linkText} →
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

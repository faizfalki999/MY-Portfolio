import { SITE } from "@/data/site";

/** Quote footer. `decorations` adds the faint scribble and star used on the home page. */
export default function SiteFooter({ decorations = false }: { decorations?: boolean }) {
  return (
    <footer className="mt-12 pt-8 border-t border-lightBorder relative w-full text-center">
      <div className="flex flex-col items-center justify-center gap-1.5 py-4 select-none relative z-10">
        <p className="text-textSecondary text-sm sm:text-base tracking-wide font-light">
          &ldquo; {SITE.quote} &rdquo;
          <span className="font-handwritten text-purple-300 font-bold text-xl sm:text-2xl ml-2">&mdash; {SITE.name}</span>
        </p>
        <div className="mt-2">
          <span className="text-[10px] text-textMuted">&copy; 2026 {SITE.fullName}. All rights reserved.</span>
        </div>
      </div>

      {decorations && (
        <>
          <div className="absolute -bottom-6 -left-6 sm:bottom-0 sm:left-0 opacity-20 pointer-events-none z-0">
            <svg className="w-24 h-24 sm:w-32 sm:h-32 text-textSecondary" viewBox="0 0 100 100" fill="none" aria-hidden="true">
              <path d="M10,80 C15,60 30,50 40,70 C50,90 20,95 10,80 Z M30,90 C45,70 60,60 70,80 C80,100 50,105 30,90 Z" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" />
            </svg>
          </div>
          <div className="absolute -bottom-4 -right-4 sm:bottom-0 sm:right-0 opacity-20 pointer-events-none z-0">
            <svg className="w-20 h-20 sm:w-28 sm:h-28 text-textSecondary" viewBox="0 0 100 100" fill="none" aria-hidden="true">
              <path d="M50,10 L62,38 L92,38 L68,56 L77,85 L50,67 L23,85 L32,56 L8,38 L38,38 Z" stroke="currentColor" strokeWidth="0.75" strokeLinejoin="round" />
            </svg>
          </div>
        </>
      )}
    </footer>
  );
}

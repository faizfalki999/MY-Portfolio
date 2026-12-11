type IconProps = { className?: string };

const stroke = { fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" } as const;
const line = { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 } as const;

export const ArrowRight = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} {...stroke} aria-hidden="true">
    <path {...line} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

export const ArrowLeft = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} {...stroke} aria-hidden="true">
    <path {...line} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

export const DownloadIcon = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} {...stroke} aria-hidden="true">
    <path {...line} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

export const ExternalIcon = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} {...stroke} aria-hidden="true">
    <path {...line} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export const ZoomIcon = ({ className = "w-3.5 h-3.5 text-white" }: IconProps) => (
  <svg className={className} {...stroke} aria-hidden="true">
    <path {...line} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
  </svg>
);

export const WhatsAppIcon = ({ className = "w-6 h-6 text-green-400 fill-current" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.817 1.45 5.426 0 9.843-4.414 9.846-9.843.002-2.63-1.023-5.102-2.886-6.968C16.46 1.928 13.99 .902 11.36.902c-5.431 0-9.849 4.418-9.852 9.848-.001 1.718.455 3.395 1.32 4.887l-1.02 3.722 3.829-1.005zm14.542-6.52c-.274-.137-1.62-.8-1.87-.892-.25-.09-.434-.137-.617.137-.183.273-.708.892-.868 1.074-.16.183-.32.205-.594.068-.273-.137-1.157-.426-2.204-1.36-.814-.727-1.364-1.626-1.524-1.9-.16-.273-.017-.42.12-.557.124-.124.274-.32.411-.478.137-.158.183-.273.274-.455.09-.183.046-.341-.023-.478-.069-.137-.617-1.488-.846-2.035-.222-.534-.443-.46-.617-.469-.158-.009-.34-.01-.52-.01-.18 0-.476.068-.724.341-.248.273-.948.928-.948 2.264 0 1.336.973 2.628 1.11 2.81.137.183 1.916 2.926 4.641 4.103.648.28 1.153.448 1.547.573.651.207 1.243.178 1.71.109.522-.078 1.62-.662 1.849-1.3.228-.637.228-1.183.16-1.297-.069-.114-.251-.182-.525-.32z" />
  </svg>
);

export const InstagramIcon = ({ className = "w-6 h-6 text-pink-400 fill-current" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

export const CodeIcon = ({ className = "w-5 h-5" }: IconProps) => (
  <svg className={className} {...stroke} aria-hidden="true">
    <path {...line} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

export const UsersIcon = ({ className = "w-5 h-5" }: IconProps) => (
  <svg className={className} {...stroke} aria-hidden="true">
    <path {...line} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

export const GitHubIcon = ({ className = "w-4 h-4 fill-current" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const YouTubeIcon = ({ className = "w-4 h-4 fill-current" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export const LinkedInIcon = ({ className = "w-4 h-4 fill-current" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 4.37v6.37zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

/** Logo and hover colour for each link in SITE.socialLinks, keyed by its name. */
export const SOCIAL_ICONS: Record<string, { Icon: (p: IconProps) => React.ReactElement; hover: string }> = {
  GitHub: { Icon: GitHubIcon, hover: "group-hover:text-white" },
  Instagram: { Icon: InstagramIcon, hover: "group-hover:text-pink-400" },
  YouTube: { Icon: YouTubeIcon, hover: "group-hover:text-red-500" },
  LinkedIn: { Icon: LinkedInIcon, hover: "group-hover:text-sky-400" },
};

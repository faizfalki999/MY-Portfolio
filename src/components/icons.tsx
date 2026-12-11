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

/** The small square with crossed diagonals used as a placeholder icon. */
export const WireIcon = ({ className = "w-6 h-6" }: IconProps) => (
  <div className={`${className} border border-lightBorder relative flex items-center justify-center`}>
    <div className="absolute inset-0 bg-[linear-gradient(to_top_right,transparent_48%,rgba(255,255,255,0.06)_50%,transparent_52%)]" />
    <div className="absolute inset-0 bg-[linear-gradient(to_bottom_right,transparent_48%,rgba(255,255,255,0.06)_50%,transparent_52%)]" />
  </div>
);

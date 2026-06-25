/** Shared blue theme classes for Services & Experience sections */

export const sectionBg = "bg-blue-600";

export const sectionShell =
  "relative overflow-hidden bg-blue-600 px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32";

export const sectionGradients = {
  top: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.18),transparent)]",
  bottom:
    "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_100%,rgba(37,99,235,0.12),transparent)]",
  divider:
    "pointer-events-none absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-blue-300/10 to-transparent",
};

export const badgeClass =
  "inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-800/30 px-4 py-1.5 text-xs font-medium tracking-wide text-blue-100";

export const headingGradient =
  "bg-gradient-to-r from-blue-100 via-blue-200 to-cyan-200 bg-clip-text text-transparent";

export const bodyText = "text-sm leading-relaxed text-blue-100/80 sm:text-base";

export const cardBase =
  "relative rounded-2xl border border-blue-400/30 bg-blue-800/30 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-300";

export const cardHover =
  "group-hover:border-blue-300/40 group-hover:bg-blue-700/40 group-hover:shadow-[0_16px_48px_rgba(59,130,246,0.15)]";

export const cardGlow =
  "pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-blue-400/0 via-blue-500/0 to-blue-600/0 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100 group-hover:from-blue-400/20 group-hover:via-blue-500/10 group-hover:to-blue-600/15";

export const iconBox =
  "inline-flex items-center justify-center rounded-xl border border-blue-300/20 bg-blue-700/30 text-blue-200 transition-colors duration-300 group-hover:border-blue-300/40 group-hover:text-white";

export const primaryButton =
  "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-900/30 hover:from-blue-500 hover:to-blue-600";

export const outlineButton =
  "border-blue-400/30 bg-blue-800/20 text-blue-100 backdrop-blur-sm hover:bg-blue-700/40 hover:text-white";

export const ctaPanel =
  "relative overflow-hidden rounded-2xl border border-blue-400/30 bg-blue-800/25 p-8 sm:p-12 md:p-14";

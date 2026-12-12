/**
 * Identificação e título das seções.
 * @author Gabriel
 * @example <SectionTitle eyebrow="Projetos" title="Projetos em destaque" />
 */
export default function SectionTitle({ eyebrow, title, description, className = "" }) {
  return (
    <div className={`mb-8 ${className}`}>
      {eyebrow && (
        <p className="mb-5 font-mono text-[11px] font-normal uppercase tracking-[0.3em] text-white/50 sm:text-xs">
          {eyebrow}
        </p>
      )}

      {title && (
        <h2 className="text-[clamp(2rem,5vw,5rem)] font-bold leading-[1.05] tracking-[-0.055em] text-white">
          {title}
        </h2>
      )}

      {description && (
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/65">
          {description}
        </p>
      )}
    </div>
  );
}

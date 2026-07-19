import VerticalLabel from "./VerticalLabel";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  /** Vertical rotated sidebar label shown to the left, e.g. "SERVICES" */
  kicker?: string;
  /** Small centered label shown above the title, e.g. "PORTFOLIO" */
  topLabel?: string;
}

export default function SectionHeading({ title, subtitle, kicker, topLabel }: SectionHeadingProps) {
  if (kicker) {
    return (
      <div className="flex items-start gap-6 mb-12">
        <VerticalLabel text={kicker} />
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">{title}</h2>
          {subtitle && <p className="text-slate-400 text-lg leading-relaxed">{subtitle}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12 max-w-2xl mx-auto text-center">
      {topLabel && (
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="w-8 h-px bg-accent"></span>
          <span className="text-xs tracking-[0.2em] font-bold text-accent uppercase">{topLabel}</span>
          <span className="w-8 h-px bg-accent"></span>
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">{title}</h2>
      <div className="w-20 h-1 bg-accent rounded-full mb-4 mx-auto"></div>
      {subtitle && <p className="text-slate-400 text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}

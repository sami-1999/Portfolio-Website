interface VerticalLabelProps {
  text: string;
}

export default function VerticalLabel({ text }: VerticalLabelProps) {
  return (
    <div className="hidden md:flex flex-col items-center flex-shrink-0 pt-1">
      <span
        className="text-xs tracking-[0.2em] font-bold text-accent uppercase"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        {text}
      </span>
      <span className="w-px flex-1 min-h-16 bg-white/15 mt-3"></span>
    </div>
  );
}

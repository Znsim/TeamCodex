import Image from "next/image";

interface BrandMarkProps {
  compact?: boolean;
  inverted?: boolean;
}

export function BrandMark({ compact = false, inverted = false }: BrandMarkProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white shadow-ambient ring-1 ring-slate-200">
        <Image
          src="/assets/concept-logo.png"
          alt="TeamMatching CLAW logo"
          fill
          priority
          sizes="40px"
          className="object-cover object-left"
        />
      </div>
      {!compact ? (
        <div className="leading-none">
          <div
            className={`font-display text-xl font-black ${
              inverted ? "text-white" : "text-brand-navy"
            }`}
          >
            팀매칭 <span className="text-brand-red">CLAW</span>
          </div>
          <div className={`mt-1 text-xs font-bold ${inverted ? "text-white/60" : "text-slate-500"}`}>
            TeamMatching CLAW
          </div>
        </div>
      ) : null}
    </div>
  );
}

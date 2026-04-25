import { type LucideIcon } from "lucide-react";

interface SectionLabelProps {
  icon: LucideIcon;
  text: string;
  /** "light" = cobalt on white (default) | "dark" = cyan on navy */
  variant?: "light" | "dark";
}

export function SectionLabel({ icon: Icon, text, variant = "light" }: SectionLabelProps) {
  const isLight = variant === "light";
  return (
    <div className="inline-flex items-center gap-2.5">
      <div
        className={`w-[3px] h-5 rounded-full flex-shrink-0 ${
          isLight ? "bg-apex-cobalt" : "bg-apex-cyan"
        }`}
      />
      <Icon
        className={`w-3.5 h-3.5 flex-shrink-0 ${
          isLight ? "text-apex-cobalt" : "text-apex-cyan"
        }`}
      />
      <span
        className={`text-[11px] font-normal uppercase tracking-[0.18em] ${
          isLight ? "text-apex-cobalt" : "text-apex-cyan"
        }`}
      >
        {text}
      </span>
    </div>
  );
}

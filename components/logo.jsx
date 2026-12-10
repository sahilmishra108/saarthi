import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Vyora mark: a "V" drawn as a career trajectory. The faint left stroke is the
 * path already travelled, the bright right stroke climbs toward a guiding
 * spark — strategy (vyuha) leading to the next opportunity.
 */
export function LogoMark({ className, title = "Vyora" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <defs>
        <linearGradient id={`vy-bg-${id}`} x1="4" y1="2" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B6CFF" />
          <stop offset="0.55" stopColor="#5B5CF6" />
          <stop offset="1" stopColor="#22C3B0" />
        </linearGradient>
        <linearGradient id={`vy-sheen-${id}`} x1="24" y1="0" x2="24" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill={`url(#vy-bg-${id})`} />
      <rect width="48" height="48" rx="14" fill={`url(#vy-sheen-${id})`} />
      <path d="M11.5 15.5 21 34" stroke="#fff" strokeOpacity="0.55" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M21 34 31.5 15" stroke="#fff" strokeWidth="4.6" strokeLinecap="round" />
      <path
        d="M37 6.5c.5 3.2 1.8 4.5 5 5-3.2.5-4.5 1.8-5 5-.5-3.2-1.8-4.5-5-5 3.2-.5 4.5-1.8 5-5Z"
        fill="#fff"
      />
    </svg>
  );
}

export default function Logo({ className, markClassName, showWordmark = true }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={markClassName} />
      {showWordmark && (
        <span className="font-display text-[1.35rem] font-bold leading-none tracking-[-0.03em] text-foreground">
          vyora
        </span>
      )}
    </span>
  );
}

import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";
type LogoVariant = "full" | "icon";

const ICON_PX: Record<LogoSize, number> = {
  sm: 20,
  md: 28,
  lg: 36,
};

const TEXT_CLASS: Record<LogoSize, string> = {
  sm: "text-base",
  md: "text-[22px]",
  lg: "text-[28px]",
};

function LogoIcon({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect
        x="5"
        y="2"
        width="22"
        height="28"
        rx="4"
        className="fill-primary"
      />
      <line x1="11" y1="9" x2="21" y2="9" stroke="white" strokeWidth="1.5" opacity="0.5" />
      <line x1="11" y1="13" x2="18" y2="13" stroke="white" strokeWidth="1.5" opacity="0.5" />
      <polyline
        points="11,21 14,24 21,17"
        fill="none"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  size = "md",
  variant = "full",
  className,
}: {
  size?: LogoSize;
  variant?: LogoVariant;
  className?: string;
}) {
  const px = ICON_PX[size];

  if (variant === "icon") {
    return (
      <span
        className={cn("inline-flex items-center", className)}
        aria-label="Aprova"
      >
        <LogoIcon size={px} />
      </span>
    );
  }

  return (
    <span
      className={cn("inline-flex items-center gap-2", className)}
      aria-label="Aprova"
    >
      <LogoIcon size={px} />
      <span
        className={cn(
          "font-heading font-extrabold tracking-tight text-primary",
          TEXT_CLASS[size],
        )}
      >
        aprova
      </span>
    </span>
  );
}

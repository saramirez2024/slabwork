interface LogoProps {
  size?: "sm" | "lg";
}

export default function Logo({ size = "sm" }: LogoProps) {
  const isLg = size === "lg";
  const chartH = isLg ? 28 : 20;
  const chartW = isLg ? 24 : 18;
  const textClass = isLg
    ? "text-3xl tracking-wider"
    : "text-2xl tracking-wider";

  return (
    <span className="inline-flex items-center gap-2">
      {/* Ascending bar chart icon */}
      <svg
        width={chartW}
        height={chartH}
        viewBox="0 0 24 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
        </defs>
        <rect x="0" y="18" width="6" height="10" rx="1.5" fill="url(#barGrad)" />
        <rect x="9" y="10" width="6" height="18" rx="1.5" fill="url(#barGrad)" />
        <rect x="18" y="2" width="6" height="26" rx="1.5" fill="url(#barGrad)" />
      </svg>

      {/* Wordmark */}
      <span className={`font-heading font-bold uppercase ${textClass}`}>
        <span className="text-white">SLAB</span>
        <span className="text-gradient">WORK</span>
      </span>
    </span>
  );
}

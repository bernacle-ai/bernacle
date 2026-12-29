type BernacleMarkProps = {
  variant?: "mark" | "horizontal" | "stacked";
  size?: "sm" | "md" | "lg";
  className?: string;
  decorative?: boolean;
};

const MARK_HEIGHT: Record<NonNullable<BernacleMarkProps["size"]>, number> = {
  sm: 20,
  md: 24,
  lg: 48,
};

// Native traced aspect ratio from bernacle_logo.png (157 / 92.46 ≈ 1.70)
const MARK_ASPECT = 1.7;

export default function BernacleMark({
  variant = "horizontal",
  size = "md",
  className = "",
  decorative = false,
}: BernacleMarkProps) {
  const height = MARK_HEIGHT[size];
  const width = Math.round(height * MARK_ASPECT);

  const emblem = (
    <span
      className="bernacle-emblem"
      style={{ width, height }}
      aria-hidden={variant !== "mark" || decorative}
      role={variant === "mark" && !decorative ? "img" : undefined}
      aria-label={
        variant === "mark" && !decorative
          ? "BERNACLE bird and envelope emblem"
          : undefined
      }
    />
  );

  if (variant === "mark") {
    return (
      <span className={`bernacle-lockup ${className}`.trim()}>{emblem}</span>
    );
  }

  return (
    <span
      className={`bernacle-lockup bernacle-lockup--${variant} ${className}`.trim()}
    >
      {emblem}
      <span className="bernacle-wordmark">BERNACLE</span>
    </span>
  );
}

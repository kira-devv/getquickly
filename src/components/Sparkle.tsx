interface SparkleProps {
  className?: string;
  size?: number;
  /** Rotation in degrees so each burst can point a different way. */
  rotate?: number;
}

/** The three short green "burst" strokes used as accents throughout the design. */
export function Sparkle({ className = '', size = 40, rotate = 0 }: SparkleProps) {
  return (
    <svg
      className={`sparkle ${className}`}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M6 26 18 32" />
        <path d="M11 9l11 15" />
        <path d="M28 4l-2 18" />
      </g>
    </svg>
  );
}

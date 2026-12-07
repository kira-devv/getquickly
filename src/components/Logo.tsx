import { useId } from 'react';

interface LogoProps {
  size?: 'md' | 'lg';
  className?: string;
}

/** Quickly brand mark: green lightning bolt + wordmark. */
export function Logo({ size = 'md', className = '' }: LogoProps) {
  const gradientId = useId();
  const iconSize = size === 'lg' ? 40 : 34;
  return (
    <span className={`logo logo--${size} ${className}`}>
      <svg width={iconSize * 0.72} height={iconSize} viewBox="0 0 26 36" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22C55E" />
            <stop offset="1" stopColor="#15803D" />
          </linearGradient>
        </defs>
        <path d="M17.5 0 2 20.2h9.2L7.6 36 24 14.4h-9.4L17.5 0Z" fill={`url(#${gradientId})`} />
      </svg>
      <span className="logo__word">Quickly</span>
    </span>
  );
}

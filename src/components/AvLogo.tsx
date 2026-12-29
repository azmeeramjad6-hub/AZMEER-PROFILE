interface AvLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function AvLogo({ size = 'md', className = '' }: AvLogoProps) {
  const dimensions =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'lg'
        ? 'w-32 h-32 md:w-40 md:h-40'
        : 'w-11 h-11';

  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="avSilver" x1="10" y1="12" x2="64" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#D4D4D8" />
          <stop offset="55%" stopColor="#71717A" />
          <stop offset="100%" stopColor="#E4E4E7" />
        </linearGradient>
        <linearGradient id="avCrimson" x1="52" y1="12" x2="108" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF3B50" />
          <stop offset="50%" stopColor="#E50920" />
          <stop offset="100%" stopColor="#8B0000" />
        </linearGradient>
        <filter id="avCrimsonGlow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#E50920" floodOpacity="0.65" />
        </filter>
      </defs>

      {/* Left Metallic Silver 'A' */}
      <path
        d="M12 86L38 14H53L41 49H59L53 63H36L28 86H12Z"
        fill="url(#avSilver)"
      />
      {/* Inner crimson accent slash on A */}
      <path d="M40 53H56L52 61H37L40 53Z" fill="#E50920" />

      {/* Right Glowing Crimson 'V' */}
      <path
        d="M52 14H68L78 58L94 14H109L83 86H69L52 14Z"
        fill="url(#avCrimson)"
        filter="url(#avCrimsonGlow)"
      />
    </svg>
  );
}

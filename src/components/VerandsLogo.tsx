import { useId } from 'react';

interface VerandsLogoProps {
  variant?: 'default' | 'inverted';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function VerandsLogo({
  variant = 'default',
  showTagline = false,
  size = 'md',
}: VerandsLogoProps) {
  const uid = useId().replace(/:/g, '');
  const pinGradId = `verands-pin-${uid}`;
  const blueGradId = `verands-blue-${uid}`;
  const speedGradId = `verands-speed-${uid}`;
  const textAGradId = `verands-a-${uid}`;

  const iconSize = size === 'lg' ? 46 : size === 'sm' ? 32 : 38;
  const wordClass =
    size === 'lg'
      ? 'text-[28px] tracking-[-0.03em]'
      : size === 'sm'
        ? 'text-[19px] tracking-[-0.025em]'
        : 'text-[22px] tracking-[-0.03em]';

  const primaryTextColor = variant === 'inverted' ? '#FFFFFF' : '#0A9BF0';
  const secondaryTextColor = variant === 'inverted' ? 'text-slate-300' : 'text-[#526577]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none shrink-0">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={pinGradId} x1="20" y1="6" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB300" />
            <stop offset="52%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#FF5A00" />
          </linearGradient>
          <linearGradient id={blueGradId} x1="6" y1="14" x2="36" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0A9BF0" />
            <stop offset="100%" stopColor="#0096E8" />
          </linearGradient>
          <linearGradient id={speedGradId} x1="4" y1="22" x2="18" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB300" />
            <stop offset="100%" stopColor="#FF5A00" />
          </linearGradient>
        </defs>

        {/* Speed lines */}
        <path
          d="M5 21H14M3 27.5H12.5M6.5 34H15"
          stroke={`url(#${speedGradId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Blue V dynamic ribbon */}
        <path
          d="M11 16H21.2L30.8 43.2L26.2 55.5C25.6 57 23.4 57 22.8 55.5L11 16Z"
          fill={variant === 'inverted' ? '#38BDF8' : `url(#${blueGradId})`}
        />

        {/* Orange gradient location pin */}
        <path
          d="M39.5 7C29.8 7 22 14.7 22 24.2C22 36.4 39.5 55.5 39.5 55.5C39.5 55.5 57 36.4 57 24.2C57 14.7 49.2 7 39.5 7Z"
          fill={`url(#${pinGradId})`}
        />

        {/* Courier carrying delivery bag inside pin */}
        <circle cx="40.2" cy="17.2" r="3.4" fill="#FFFFFF" />
        <path
          d="M35.4 23.6C35.8 22.1 37.1 21.1 38.7 21.1H41.3C42.9 21.1 44.3 22.1 44.9 23.5L46.3 26.6C46.7 27.4 46.2 28.4 45.3 28.6C44.6 28.8 43.8 28.4 43.4 27.7L42.3 25.4V30.6L45.2 35.6C45.7 36.4 45.4 37.5 44.5 37.9C43.7 38.4 42.6 38.1 42.2 37.3L39.6 32.7L36.8 37.3C36.3 38.1 35.3 38.3 34.5 37.8C33.7 37.4 33.4 36.3 33.9 35.5L36.9 30.4V25.5L35.8 27.3C35.4 28 34.5 28.2 33.8 27.8C33.1 27.4 32.8 26.5 33.2 25.8L35.4 23.6Z"
          fill="#FFFFFF"
        />
        {/* Delivery bag */}
        <rect x="44.2" y="27.2" width="6.2" height="5.4" rx="1.2" fill="#FFFFFF" />
        <path
          d="M45.7 27.2V26.2C45.7 25.4 46.4 24.8 47.3 24.8C48.2 24.8 48.9 25.4 48.9 26.2V27.2"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold inline-flex items-baseline whitespace-nowrap ${wordClass}`}
          style={{ color: primaryTextColor }}
        >
          <span>VER</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 28 30"
            className="inline-block h-[0.79em] w-auto -mx-[0.02em] translate-y-[0.015em]"
          >
            <defs>
              <linearGradient id={textAGradId} x1="0" y1="0" x2="28" y2="30" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFB300" />
                <stop offset="50%" stopColor="#FF7A00" />
                <stop offset="100%" stopColor="#FF5A00" />
              </linearGradient>
            </defs>
            <path
              d="M11.2 1.2H16.8L27.5 29H21.2L19.1 23.2H8.9L6.8 29H0.5L11.2 1.2ZM10.7 18.2H17.3L14 8.7L10.7 18.2Z"
              fill={`url(#${textAGradId})`}
            />
          </svg>
          <span className="sr-only">A</span>
          <span>NDS</span>
        </span>
        {showTagline && (
          <span className={`mt-1 text-[11px] font-medium tracking-[0.02em] ${secondaryTextColor}`}>
            On Demand Errand Services
          </span>
        )}
      </span>
    </span>
  );
}

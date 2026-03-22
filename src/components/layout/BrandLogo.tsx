import { useId } from 'react';

type BrandLogoProps = {
  size?: 'sm' | 'md';
  subtitle?: string;
};

const sizeStyles = {
  sm: {
    icon: 'h-11 w-11 rounded-[18px]',
    title: 'text-lg',
    subtitle: 'text-[11px] tracking-[0.26em]',
  },
  md: {
    icon: 'h-12 w-12 rounded-[20px]',
    title: 'text-xl',
    subtitle: 'text-xs tracking-[0.22em]',
  },
};

const BrandLogo = ({ size = 'sm', subtitle = 'Artisan atelier' }: BrandLogoProps) => {
  const uniqueId = useId().replaceAll(':', '');
  const gradientId = `craftoria-gradient-${uniqueId}`;
  const glowId = `craftoria-glow-${uniqueId}`;
  const styles = sizeStyles[size];

  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative flex items-center justify-center overflow-hidden border border-white/70 bg-[linear-gradient(145deg,#f8e1d7_0%,#f1cfc0_38%,#c97e6a_100%)] shadow-[0_22px_36px_-24px_rgba(143,79,64,0.8)] ${styles.icon}`}
      >
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="10" y1="8" x2="54" y2="58" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fff8f3" />
              <stop offset="0.52" stopColor="#f4d5c8" />
              <stop offset="1" stopColor="#c97d67" />
            </linearGradient>
            <radialGradient id={glowId} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(18 16) rotate(52) scale(25)">
              <stop stopColor="#fffaf5" stopOpacity="0.95" />
              <stop offset="1" stopColor="#fffaf5" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="3" y="3" width="58" height="58" rx="18" fill={`url(#${gradientId})`} />
          <circle cx="18" cy="16" r="18" fill={`url(#${glowId})`} />
          <path
            d="M41.5 18.5C38.7 15.7 34.8 14 30.5 14C20.8 14 14 22.1 14 32C14 41.9 20.8 50 30.5 50C34.8 50 38.7 48.3 41.5 45.5"
            fill="none"
            stroke="#fff8f3"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M31.5 22.5C36.4 22.5 40.3 26.2 40.9 31"
            fill="none"
            stroke="#8e5347"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M41.5 16.5C46.5 11.2 51.7 11.4 55 13.4C52.8 18.2 48.5 20.5 42.6 20.1"
            fill="#fff4ed"
          />
          <path
            d="M38.8 13.1C40.4 8.3 44.3 6 48.7 6C49 11 45.9 14.8 40.8 15.8"
            fill="#b56c5d"
          />
          <circle cx="44.5" cy="37.5" r="3.4" fill="#fff6f0" />
        </svg>
      </div>

      <div className="min-w-0">
        <p className={`font-display font-semibold tracking-[-0.04em] text-stone-900 ${styles.title}`}>
          Craftoria
        </p>
        <p className={`uppercase text-stone-500 ${styles.subtitle}`}>{subtitle}</p>
      </div>
    </div>
  );
};

export default BrandLogo;

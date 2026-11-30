export type SvgBgVariant =
  | 'hero'
  | 'services'
  | 'about'
  | 'products'
  | 'contact';

interface LayeredSvgBgProps {
  variant: SvgBgVariant;
}

export function LayeredSvgBg({ variant }: LayeredSvgBgProps) {
  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Single restrained navy-to-blue radial focal glow */}
        <div
          className="absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(0,87,255,0.45) 0%, rgba(56,189,248,0.12) 45%, rgba(5,8,17,0) 75%)',
          }}
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-40"
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="klyrova-hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="#1E293B"
                strokeWidth="0.75"
              />
            </pattern>
            <linearGradient id="klyrova-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#0057FF" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#050811" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1440" height="820" fill="url(#klyrova-hero-grid)" />
          {/* Orbital globe horizon geometry echoing the brand visual */}
          <circle cx="1090" cy="410" r="320" stroke="url(#klyrova-arc-grad)" strokeWidth="1.25" />
          <circle cx="1090" cy="410" r="230" stroke="#1E3A8A" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="6 8" />
          <ellipse cx="1090" cy="410" rx="320" ry="110" transform="rotate(-18 1090 410)" stroke="#38BDF8" strokeOpacity="0.25" strokeWidth="1" />
          <path d="M 120 680 L 540 360 L 1090 410" stroke="#2563EB" strokeOpacity="0.3" strokeWidth="1" />
          <circle cx="540" cy="360" r="3.5" fill="#38BDF8" fillOpacity="0.7" />
          <circle cx="1090" cy="410" r="4.5" fill="#0057FF" fillOpacity="0.9" />
          <circle cx="885" cy="212" r="3" fill="#38BDF8" fillOpacity="0.6" />
          <circle cx="1295" cy="542" r="3" fill="#38BDF8" fillOpacity="0.5" />
        </svg>
      </div>
    );
  }

  if (variant === 'services') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <svg
          className="absolute inset-0 h-full w-full opacity-30"
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="klyrova-services-dots" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#334155" />
            </pattern>
          </defs>
          <rect width="1440" height="720" fill="url(#klyrova-services-dots)" />
          <path d="M -60 560 L 460 120 L 980 420 L 1500 60" stroke="#1E3A8A" strokeOpacity="0.45" strokeWidth="1.25" />
          <path d="M 0 640 L 580 220 L 1140 500 L 1480 240" stroke="#38BDF8" strokeOpacity="0.16" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (variant === 'about') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <svg
          className="absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 1440 540"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="1220" cy="140" r="240" stroke="#1E3A8A" strokeOpacity="0.45" strokeWidth="1" />
          <circle cx="1220" cy="140" r="150" stroke="#38BDF8" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 6" />
          <path d="M 80 480 Q 640 240 1320 440" stroke="#2563EB" strokeOpacity="0.25" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  if (variant === 'products') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <svg
          className="absolute inset-0 h-full w-full opacity-30"
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect x="880" y="70" width="220" height="220" rx="16" stroke="#1E3A8A" strokeOpacity="0.5" transform="rotate(14 880 70)" />
          <rect x="960" y="130" width="220" height="220" rx="16" stroke="#38BDF8" strokeOpacity="0.22" transform="rotate(14 960 130)" />
          <path d="M 100 420 L 520 260 L 840 340" stroke="#2563EB" strokeOpacity="0.25" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  // contact
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 1440 480"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="220" cy="380" r="260" stroke="#1E3A8A" strokeOpacity="0.4" strokeWidth="1" />
        <circle cx="1240" cy="90" r="200" stroke="#38BDF8" strokeOpacity="0.2" strokeWidth="1" />
      </svg>
    </div>
  );
}

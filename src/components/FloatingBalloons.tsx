import React from 'react';

interface BalloonProps {
  className: string;
  colorTop: string;
  colorBottom: string;
  highlight: string;
  stringPath?: string;
}

function PastelBalloon({
  className,
  colorTop,
  colorBottom,
  highlight,
  stringPath = 'M 32 76 C 28 96, 38 112, 30 132',
}: BalloonProps) {
  const gradId = `balloon-${colorTop.replace('#', '')}-${colorBottom.replace('#', '')}`;
  return (
    <svg viewBox="0 0 64 140" className={className} fill="none">
      <defs>
        <radialGradient id={gradId} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor={highlight} />
          <stop offset="48%" stopColor={colorTop} />
          <stop offset="100%" stopColor={colorBottom} />
        </radialGradient>
      </defs>
      {/* Delicate curly ribbon */}
      <path
        d={stringPath}
        stroke="rgba(166, 118, 134, 0.42)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Knot */}
      <path d="M 29 73 L 35 73 L 33 77 L 31 77 Z" fill={colorBottom} />
      {/* Matte translucent balloon body */}
      <ellipse cx="32" cy="40" rx="25" ry="33" fill={`url(#${gradId})`} opacity="0.92" />
      {/* Soft specular sheen */}
      <ellipse
        cx="22"
        cy="26"
        rx="5.5"
        ry="11"
        transform="rotate(22 22 26)"
        fill="rgba(255,255,255,0.48)"
      />
    </svg>
  );
}

export const FloatingBalloons: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Left side balloons */}
      <PastelBalloon
        className="animate-balloon-1 absolute left-[2%] top-[24%] w-10 sm:w-14 md:w-16 lg:left-[5%] opacity-80 sm:opacity-90"
        highlight="#fff0f5"
        colorTop="#f4adc4"
        colorBottom="#d97298"
      />
      <PastelBalloon
        className="animate-balloon-3 absolute left-[4%] bottom-[22%] hidden sm:block w-12 md:w-14 lg:left-[8%] opacity-75"
        highlight="#fffaf0"
        colorTop="#f7d897"
        colorBottom="#e0ab52"
        stringPath="M 32 76 C 36 96, 26 112, 34 134"
      />

      {/* Right side balloons */}
      <PastelBalloon
        className="animate-balloon-2 absolute right-[2%] top-[28%] w-10 sm:w-14 md:w-16 lg:right-[5%] opacity-80 sm:opacity-90"
        highlight="#fbf5ff"
        colorTop="#dfc3f2"
        colorBottom="#b88ed4"
        stringPath="M 32 76 C 36 96, 26 112, 34 134"
      />
      <PastelBalloon
        className="animate-balloon-4 absolute right-[4%] bottom-[24%] hidden sm:block w-12 md:w-14 lg:right-[8%] opacity-80"
        highlight="#fff2f6"
        colorTop="#f7bfd0"
        colorBottom="#de82a2"
      />

      {/* Subtle golden & rose sparkles */}
      <span
        className="animate-sparkle absolute left-[12%] top-[48%] text-lg sm:text-xl text-[#d99d43]"
      >
        ✦
      </span>
      <span
        className="animate-sparkle absolute right-[11%] top-[52%] text-lg sm:text-xl text-[#d3779c]"
        style={{ animationDelay: '0.9s' }}
      >
        ✧
      </span>
      <span
        className="animate-sparkle absolute left-[18%] bottom-[32%] hidden md:inline text-base text-[#d99d43]"
        style={{ animationDelay: '1.4s' }}
      >
        ✦
      </span>
      <span
        className="animate-sparkle absolute right-[17%] top-[36%] hidden md:inline text-base text-[#e09d42]"
        style={{ animationDelay: '0.4s' }}
      >
        ✧
      </span>
    </div>
  );
};

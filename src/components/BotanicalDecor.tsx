import React from 'react';

export const BotanicalDecor: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-10 overflow-hidden select-none"
    >
      {/* Bottom-left leafy botanical cluster */}
      <svg
        viewBox="0 0 260 240"
        className="animate-plant-left absolute -bottom-3 -left-5 w-28 sm:w-44 md:w-56 opacity-90"
        fill="none"
      >
        <defs>
          <linearGradient id="leafDarkL" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#2f4a35" />
            <stop offset="100%" stopColor="#5c815a" />
          </linearGradient>
          <linearGradient id="leafMidL" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#436548" />
            <stop offset="100%" stopColor="#7ca173" />
          </linearGradient>
          <linearGradient id="leafBrightL" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#5f825b" />
            <stop offset="100%" stopColor="#a4be94" />
          </linearGradient>
          <linearGradient id="potBlushL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e9d2c5" />
            <stop offset="100%" stopColor="#cfa797" />
          </linearGradient>
        </defs>

        {/* Soft floor shadow */}
        <ellipse cx="62" cy="232" rx="58" ry="8" fill="rgba(89,50,67,0.08)" />

        {/* Back taller dark leaves */}
        <path
          d="M 52 190 C 26 132, 16 74, 42 26 C 68 74, 72 132, 62 190 Z"
          fill="url(#leafDarkL)"
        />
        <path d="M 43 44 L 54 188" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />

        <path
          d="M 60 192 C 74 128, 108 78, 146 52 C 136 106, 106 154, 74 196 Z"
          fill="url(#leafDarkL)"
        />
        <path d="M 136 62 L 68 190" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />

        {/* Mid layered leaves */}
        <path
          d="M 46 196 C 4 162, -6 116, 12 72 C 42 104, 58 148, 56 196 Z"
          fill="url(#leafMidL)"
        />
        <path
          d="M 68 196 C 98 158, 144 126, 198 122 C 166 160, 122 188, 78 202 Z"
          fill="url(#leafMidL)"
        />
        <path d="M 184 128 L 76 196" stroke="rgba(255,255,255,0.24)" strokeWidth="1.1" />

        {/* Foreground warm sage eucalyptus sprigs */}
        <path
          d="M 56 196 C 44 156, 62 108, 92 78"
          stroke="#466847"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="66" cy="144" rx="14" ry="8" transform="rotate(-38 66 144)" fill="url(#leafBrightL)" />
        <ellipse cx="82" cy="116" rx="13" ry="7.5" transform="rotate(-24 82 116)" fill="url(#leafBrightL)" />
        <ellipse cx="60" cy="116" rx="11" ry="6.5" transform="rotate(30 60 116)" fill="url(#leafMidL)" />
        <ellipse cx="92" cy="84" rx="10" ry="6" transform="rotate(-48 92 84)" fill="url(#leafBrightL)" />

        <path
          d="M 76 202 C 118 192, 162 184, 212 192"
          stroke="#4f7250"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <ellipse cx="122" cy="186" rx="12" ry="6.5" transform="rotate(-22 122 186)" fill="url(#leafBrightL)" />
        <ellipse cx="152" cy="180" rx="11" ry="6" transform="rotate(-14 152 180)" fill="url(#leafMidL)" />
        <ellipse cx="176" cy="196" rx="10" ry="5.5" transform="rotate(18 176 196)" fill="url(#leafBrightL)" />
        <ellipse cx="204" cy="190" rx="9" ry="5" transform="rotate(-8 204 190)" fill="url(#leafBrightL)" />

        {/* Subtle warm ivory & blush buds */}
        <circle cx="88" cy="128" r="3" fill="#f7c8d6" opacity="0.88" />
        <circle cx="132" cy="176" r="2.8" fill="#fbe0a2" opacity="0.88" />

        {/* Ceramic terracotta-blush planter pot */}
        <path
          d="M 24 192 H 96 L 86 238 H 34 Z"
          fill="url(#potBlushL)"
        />
        <rect x="20" y="186" width="80" height="10" rx="5" fill="#edd8cc" />
        <path d="M 32 204 H 88" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
      </svg>

      {/* Bottom-right leafy botanical cluster (echoing reference corner plant) */}
      <svg
        viewBox="0 0 260 240"
        className="animate-plant-right absolute -bottom-3 -right-5 w-28 sm:w-44 md:w-56 opacity-90"
        fill="none"
      >
        <defs>
          <linearGradient id="leafDarkR" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#2f4a35" />
            <stop offset="100%" stopColor="#5c815a" />
          </linearGradient>
          <linearGradient id="leafMidR" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#436548" />
            <stop offset="100%" stopColor="#7ca173" />
          </linearGradient>
          <linearGradient id="leafBrightR" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#5f825b" />
            <stop offset="100%" stopColor="#a4be94" />
          </linearGradient>
          <linearGradient id="potBlushR" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e9d2c5" />
            <stop offset="100%" stopColor="#cfa797" />
          </linearGradient>
        </defs>

        <ellipse cx="198" cy="232" rx="58" ry="8" fill="rgba(89,50,67,0.08)" />

        {/* Full rounded bushy leafy plant silhouettes inspired by the reference photo's bottom-right plant */}
        <path
          d="M 208 190 C 234 134, 244 76, 218 28 C 192 76, 188 134, 198 190 Z"
          fill="url(#leafDarkR)"
        />
        <path d="M 216 46 L 205 188" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />

        <path
          d="M 198 192 C 184 128, 150 76, 110 54 C 122 108, 152 154, 184 196 Z"
          fill="url(#leafDarkR)"
        />
        <path d="M 122 64 L 190 190" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />

        <path
          d="M 212 196 C 254 162, 266 116, 248 74 C 218 106, 202 148, 204 196 Z"
          fill="url(#leafMidR)"
        />
        <path
          d="M 192 196 C 162 158, 116 126, 62 124 C 94 162, 138 188, 182 202 Z"
          fill="url(#leafMidR)"
        />

        {/* Delicate dense small sage leaflets for lush cozy texture */}
        <path
          d="M 202 196 C 214 152, 196 106, 166 78"
          stroke="#466847"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="192" cy="142" rx="14" ry="8" transform="rotate(38 192 142)" fill="url(#leafBrightR)" />
        <ellipse cx="176" cy="116" rx="13" ry="7.5" transform="rotate(24 176 116)" fill="url(#leafBrightR)" />
        <ellipse cx="202" cy="112" rx="11" ry="6.5" transform="rotate(-30 202 112)" fill="url(#leafMidR)" />
        <ellipse cx="166" cy="84" rx="10" ry="6" transform="rotate(48 166 84)" fill="url(#leafBrightR)" />

        <path
          d="M 184 202 C 142 192, 98 184, 52 192"
          stroke="#4f7250"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <ellipse cx="138" cy="186" rx="12" ry="6.5" transform="rotate(22 138 186)" fill="url(#leafBrightR)" />
        <ellipse cx="110" cy="180" rx="11" ry="6" transform="rotate(14 110 180)" fill="url(#leafMidR)" />
        <ellipse cx="86" cy="196" rx="10" ry="5.5" transform="rotate(-18 86 196)" fill="url(#leafBrightR)" />
        <ellipse cx="58" cy="190" rx="9" ry="5" transform="rotate(8 58 190)" fill="url(#leafBrightR)" />

        {/* Subtle golden glow highlight kissed by the fairy lights */}
        <circle cx="170" cy="128" r="3" fill="#fbe0a2" opacity="0.88" />
        <circle cx="128" cy="176" r="2.8" fill="#f7c8d6" opacity="0.88" />

        {/* Ceramic terracotta-blush planter pot */}
        <path
          d="M 164 192 H 236 L 226 238 H 174 Z"
          fill="url(#potBlushR)"
        />
        <rect x="160" y="186" width="80" height="10" rx="5" fill="#edd8cc" />
        <path d="M 172 204 H 228" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
      </svg>
    </div>
  );
};

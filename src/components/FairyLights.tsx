import React from 'react';

interface BulbSpec {
  id: string;
  x: number;
  y: number;
  cordY: number;
  scale: number;
  variant: 'a' | 'b';
  delay: string;
  duration: string;
  tilt: number;
}

const UPPER_BULBS: BulbSpec[] = [
  { id: 'u1', x: 88, y: 66, cordY: 36, scale: 0.94, variant: 'a', delay: '0s', duration: '3.6s', tilt: -3 },
  { id: 'u2', x: 256, y: 112, cordY: 82, scale: 1.0, variant: 'b', delay: '0.7s', duration: '4.2s', tilt: -2 },
  { id: 'u3', x: 444, y: 130, cordY: 100, scale: 0.92, variant: 'a', delay: '1.4s', duration: '3.4s', tilt: 1 },
  { id: 'u4', x: 642, y: 104, cordY: 74, scale: 1.02, variant: 'b', delay: '0.3s', duration: '4.5s', tilt: 2 },
  { id: 'u5', x: 820, y: 106, cordY: 76, scale: 0.96, variant: 'a', delay: '1.1s', duration: '3.8s', tilt: -1 },
  { id: 'u6', x: 1010, y: 128, cordY: 98, scale: 0.94, variant: 'b', delay: '1.9s', duration: '4.1s', tilt: -2 },
  { id: 'u7', x: 1196, y: 106, cordY: 76, scale: 1.02, variant: 'a', delay: '0.5s', duration: '3.7s', tilt: 2 },
  { id: 'u8', x: 1362, y: 64, cordY: 34, scale: 0.92, variant: 'b', delay: '1.6s', duration: '4.3s', tilt: 3 },
];

const LOWER_BULBS: BulbSpec[] = [
  { id: 'l1', x: 164, y: 152, cordY: 122, scale: 0.88, variant: 'b', delay: '0.9s', duration: '3.9s', tilt: 3 },
  { id: 'l2', x: 348, y: 196, cordY: 166, scale: 0.9, variant: 'a', delay: '1.8s', duration: '4.4s', tilt: 1 },
  { id: 'l3', x: 540, y: 184, cordY: 154, scale: 0.84, variant: 'b', delay: '0.2s', duration: '3.5s', tilt: -1 },
  { id: 'l4', x: 912, y: 182, cordY: 152, scale: 0.86, variant: 'a', delay: '1.3s', duration: '4.0s', tilt: 2 },
  { id: 'l5', x: 1104, y: 194, cordY: 164, scale: 0.9, variant: 'b', delay: '0.6s', duration: '3.6s', tilt: -1 },
  { id: 'l6', x: 1288, y: 148, cordY: 118, scale: 0.86, variant: 'a', delay: '2.1s', duration: '4.2s', tilt: -3 },
];

const MOBILE_BULBS: BulbSpec[] = [
  { id: 'm1', x: 42, y: 58, cordY: 28, scale: 0.92, variant: 'a', delay: '0s', duration: '3.6s', tilt: -3 },
  { id: 'm2', x: 122, y: 92, cordY: 62, scale: 1.0, variant: 'b', delay: '0.8s', duration: '4.2s', tilt: -1 },
  { id: 'm3', x: 206, y: 102, cordY: 72, scale: 0.94, variant: 'a', delay: '1.5s', duration: '3.8s', tilt: 1 },
  { id: 'm4', x: 292, y: 90, cordY: 60, scale: 1.0, variant: 'b', delay: '0.4s', duration: '4.4s', tilt: 2 },
  { id: 'm5', x: 372, y: 56, cordY: 26, scale: 0.9, variant: 'a', delay: '1.2s', duration: '3.5s', tilt: 3 },
];

function CrystalBulb({ bulb }: { bulb: BulbSpec }) {
  const animClass = bulb.variant === 'a' ? 'animate-bulb-a' : 'animate-bulb-b';

  return (
    <g
      transform={`translate(${bulb.x}, ${bulb.cordY}) rotate(${bulb.tilt}) scale(${bulb.scale})`}
    >
      {/* Subtle downward warm light wash */}
      <path
        d="M -12 34 L -48 112 L 48 112 L 12 34 Z"
        fill="url(#lightCone)"
        opacity="0.28"
      />

      {/* Ambient radial golden halo */}
      <circle
        cx="0"
        cy="34"
        r="50"
        fill="url(#bulbHalo)"
        className="animate-bulb-halo"
        style={{ animationDelay: bulb.delay, animationDuration: bulb.duration }}
      />

      {/* Drop wire from twisted cord to socket */}
      <line x1="-1.2" y1="0" x2="-1.2" y2="10" stroke="#e4c58f" strokeWidth="1.6" />
      <line x1="1.2" y1="0" x2="1.2" y2="10" stroke="#fff3d1" strokeWidth="1.1" />

      {/* Bulb assembly with gentle glow/flicker */}
      <g
        className={animClass}
        style={{ animationDelay: bulb.delay, animationDuration: bulb.duration }}
      >
        {/* Clear glass socket collar (inspired by reference photo) */}
        <rect
          x="-5.8"
          y="7"
          width="11.6"
          height="13.5"
          rx="2.6"
          fill="url(#socketGlass)"
          stroke="rgba(222, 169, 78, 0.72)"
          strokeWidth="0.9"
        />
        <rect
          x="-3.6"
          y="10"
          width="2.2"
          height="8"
          rx="1"
          fill="rgba(255, 255, 255, 0.78)"
        />
        <line x1="-5.2" y1="15.5" x2="5.2" y2="15.5" stroke="rgba(205, 148, 56, 0.45)" strokeWidth="0.8" />

        {/* Crystal bubble globe */}
        <circle
          cx="0"
          cy="34"
          r="17.8"
          fill="url(#crystalGlobe)"
          stroke="rgba(232, 174, 68, 0.78)"
          strokeWidth="0.85"
        />

        {/* Cracked-glass / bubble internal texture */}
        <circle
          cx="0"
          cy="34"
          r="16.2"
          fill="url(#bubblePattern)"
          opacity="0.72"
        />

        {/* Glowing central filament pillar */}
        <g
          className="animate-bulb-core"
          style={{ animationDelay: bulb.delay, animationDuration: bulb.duration }}
        >
          <rect
            x="-2.6"
            y="21"
            width="5.2"
            height="14.5"
            rx="2.6"
            fill="#fffef4"
            opacity="0.96"
          />
          <circle cx="0" cy="30" r="7.5" fill="url(#coreFlare)" />
        </g>

        {/* Glass specular reflections */}
        <path
          d="M -10.5 26 A 13 13 0 0 1 -3.5 19.5"
          fill="none"
          stroke="rgba(255, 255, 255, 0.9)"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="-7.5" cy="24" r="1.6" fill="rgba(255,255,255,0.88)" />
        <circle cx="8" cy="42" r="1.15" fill="rgba(255, 246, 200, 0.78)" />
      </g>
    </g>
  );
}

export const FairyLights: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-10 overflow-hidden select-none"
    >
      {/* Top Hanging Botanical Vine (left corner, draping gracefully behind the lights) */}
      <svg
        viewBox="0 0 280 280"
        className="animate-vine-sway absolute -top-2 -left-4 w-32 sm:w-44 md:w-56 opacity-90"
        fill="none"
      >
        <defs>
          <linearGradient id="vineLeafA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6f9468" />
            <stop offset="100%" stopColor="#3c5a41" />
          </linearGradient>
          <linearGradient id="vineLeafB" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#4c6e4e" />
            <stop offset="100%" stopColor="#8caf81" />
          </linearGradient>
        </defs>
        {/* Main trailing stems */}
        <path
          d="M 14 -6 C 24 38, 12 88, 36 144 C 52 182, 44 214, 58 248"
          stroke="#466146"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 46 -6 C 58 34, 88 64, 118 102 C 138 128, 154 148, 174 166"
          stroke="#517052"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 6 -2 C 52 16, 106 14, 160 28"
          stroke="#4f6d4f"
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Leaves along primary vine */}
        <path d="M 18 32 C -2 30, -6 50, 14 58 C 22 48, 22 40, 18 32 Z" fill="url(#vineLeafA)" />
        <path d="M 22 46 C 42 36, 52 50, 38 66 C 28 62, 23 55, 22 46 Z" fill="url(#vineLeafB)" />
        <path d="M 20 84 C 0 84, -2 104, 16 112 C 25 102, 24 92, 20 84 Z" fill="url(#vineLeafB)" />
        <path d="M 25 106 C 48 96, 58 112, 42 128 C 30 124, 26 116, 25 106 Z" fill="url(#vineLeafA)" />
        <path d="M 38 148 C 18 152, 16 172, 34 178 C 44 168, 43 158, 38 148 Z" fill="url(#vineLeafA)" />
        <path d="M 45 178 C 66 172, 74 188, 56 202 C 46 196, 44 188, 45 178 Z" fill="url(#vineLeafB)" />
        <path d="M 52 214 C 36 220, 36 236, 50 240 C 57 232, 57 222, 52 214 Z" fill="url(#vineLeafA)" />
        <path d="M 58 242 C 70 246, 68 262, 55 266 C 50 258, 51 248, 58 242 Z" fill="url(#vineLeafB)" />

        {/* Leaves along diagonal vine */}
        <path d="M 68 38 C 72 16, 92 14, 96 34 C 86 42, 76 42, 68 38 Z" fill="url(#vineLeafB)" />
        <path d="M 88 58 C 70 66, 70 84, 88 86 C 97 76, 95 66, 88 58 Z" fill="url(#vineLeafA)" />
        <path d="M 112 88 C 122 68, 142 70, 140 90 C 130 96, 120 94, 112 88 Z" fill="url(#vineLeafA)" />
        <path d="M 134 118 C 118 128, 120 146, 138 144 C 146 136, 143 125, 134 118 Z" fill="url(#vineLeafB)" />
        <path d="M 158 146 C 170 132, 186 136, 182 152 C 172 158, 163 154, 158 146 Z" fill="url(#vineLeafA)" />

        {/* Soft blossom buds on vine */}
        <circle cx="42" cy="54" r="3" fill="#f7c8d6" opacity="0.85" />
        <circle cx="96" cy="40" r="2.6" fill="#fbe0a2" opacity="0.85" />
        <circle cx="144" cy="96" r="2.4" fill="#f7c8d6" opacity="0.8" />
        <circle cx="34" cy="182" r="2.5" fill="#fbe0a2" opacity="0.8" />
      </svg>

      {/* Delicate right-corner sprig */}
      <svg
        viewBox="0 0 180 140"
        className="animate-vine-sway-alt absolute -top-2 -right-3 hidden sm:block w-28 md:w-36 opacity-80"
        fill="none"
      >
        <path
          d="M 176 -4 C 146 26, 118 44, 86 74"
          stroke="#4d6c4d"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M 148 22 C 128 10, 118 22, 130 34 C 138 34, 144 30, 148 22 Z" fill="#6f9468" />
        <path d="M 134 34 C 148 48, 138 62, 122 54 C 122 44, 126 38, 134 34 Z" fill="#466847" />
        <path d="M 110 52 C 92 42, 82 54, 96 66 C 104 64, 108 58, 110 52 Z" fill="#7c9e74" />
        <circle cx="114" cy="42" r="2.6" fill="#fbe0a2" opacity="0.8" />
      </svg>

      {/* Shared SVG defs + Desktop Double-Swag Fairy Light Garland */}
      <svg
        viewBox="0 0 1440 245"
        preserveAspectRatio="xMidYMin slice"
        className="hidden sm:block w-full h-auto max-h-[235px]"
        fill="none"
      >
        <defs>
          <radialGradient id="bulbHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe184" stopOpacity="0.72" />
            <stop offset="40%" stopColor="#ffc55c" stopOpacity="0.28" />
            <stop offset="72%" stopColor="#ffb74a" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffb74a" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="lightCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd77a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ffd77a" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="crystalGlobe" cx="50%" cy="42%" r="56%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="22%" stopColor="#fff7cc" />
            <stop offset="56%" stopColor="#ffd463" />
            <stop offset="86%" stopColor="#eda12b" />
            <stop offset="100%" stopColor="#d18019" />
          </radialGradient>

          <radialGradient id="coreFlare" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="45%" stopColor="#fff0a6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ffca4b" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="socketGlass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,244,205,0.9)" />
            <stop offset="45%" stopColor="rgba(255,255,255,0.95)" />
            <stop offset="100%" stopColor="rgba(232,188,108,0.88)" />
          </linearGradient>

          {/* Cracked-glass / crystal bubble dot texture */}
          <pattern id="bubblePattern" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.05" fill="#fffdf0" opacity="0.78" />
            <circle cx="6" cy="3" r="0.8" fill="#d9891f" opacity="0.55" />
            <circle cx="3.8" cy="6.2" r="0.9" fill="#ffffff" opacity="0.7" />
            <circle cx="6.8" cy="6.8" r="0.65" fill="#f3a930" opacity="0.5" />
          </pattern>
        </defs>

        {/* Upper twisted translucent warm copper-gold cord */}
        <path
          d="M -20 4 Q 180 94, 360 100 Q 540 106, 720 64 Q 900 106, 1080 100 Q 1260 94, 1460 4"
          stroke="#d9ad68"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M -20 4 Q 180 94, 360 100 Q 540 106, 720 64 Q 900 106, 1080 100 Q 1260 94, 1460 4"
          stroke="#fff3cf"
          strokeWidth="1.6"
          strokeDasharray="10 7"
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* Lower layered swag cord (echoing the double drape in reference photo) */}
        <path
          d="M 40 36 Q 270 198, 520 156 Q 640 136, 720 64 Q 800 136, 920 156 Q 1170 198, 1400 36"
          stroke="#d6a760"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M 40 36 Q 270 198, 520 156 Q 640 136, 720 64 Q 800 136, 920 156 Q 1170 198, 1400 36"
          stroke="#fff0c4"
          strokeWidth="1.3"
          strokeDasharray="8 6"
          strokeLinecap="round"
          opacity="0.88"
        />

        {/* Tiny ambient bokeh dots near the top edge */}
        <circle cx="192" cy="36" r="4" fill="#ffe18b" opacity="0.45" className="animate-sparkle" />
        <circle cx="518" cy="48" r="3" fill="#ffd973" opacity="0.38" className="animate-sparkle" style={{ animationDelay: '0.9s' }} />
        <circle cx="950" cy="42" r="3.5" fill="#ffe18b" opacity="0.42" className="animate-sparkle" style={{ animationDelay: '1.4s' }} />
        <circle cx="1262" cy="34" r="3.2" fill="#ffd973" opacity="0.4" className="animate-sparkle" style={{ animationDelay: '0.5s' }} />

        {/* Render lower bulbs slightly behind upper bulbs */}
        {LOWER_BULBS.map((bulb) => (
          <CrystalBulb key={bulb.id} bulb={bulb} />
        ))}
        {UPPER_BULBS.map((bulb) => (
          <CrystalBulb key={bulb.id} bulb={bulb} />
        ))}
      </svg>

      {/* Mobile Compact Fairy Light Garland */}
      <svg
        viewBox="0 0 414 148"
        className="block sm:hidden w-full h-auto"
        fill="none"
      >
        <defs>
          <radialGradient id="bulbHaloMob" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe184" stopOpacity="0.68" />
            <stop offset="45%" stopColor="#ffc55c" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#ffb74a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="crystalGlobeMob" cx="50%" cy="42%" r="56%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#fff7cc" />
            <stop offset="60%" stopColor="#ffd463" />
            <stop offset="100%" stopColor="#d8871c" />
          </radialGradient>
          <pattern id="bubblePatternMob" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.95" fill="#fffdf0" opacity="0.78" />
            <circle cx="5.2" cy="3" r="0.7" fill="#d9891f" opacity="0.52" />
            <circle cx="3.2" cy="5.5" r="0.8" fill="#ffffff" opacity="0.68" />
          </pattern>
        </defs>

        <path
          d="M -10 8 Q 207 104, 424 8"
          stroke="#d9ad68"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M -10 8 Q 207 104, 424 8"
          stroke="#fff3cf"
          strokeWidth="1.4"
          strokeDasharray="8 6"
          strokeLinecap="round"
          opacity="0.95"
        />

        {MOBILE_BULBS.map((bulb) => {
          const animClass = bulb.variant === 'a' ? 'animate-bulb-a' : 'animate-bulb-b';
          return (
            <g
              key={bulb.id}
              transform={`translate(${bulb.x}, ${bulb.cordY}) rotate(${bulb.tilt}) scale(${bulb.scale * 0.86})`}
            >
              <circle
                cx="0"
                cy="30"
                r="42"
                fill="url(#bulbHaloMob)"
                className="animate-bulb-halo"
                style={{ animationDelay: bulb.delay, animationDuration: bulb.duration }}
              />
              <line x1="-1" y1="0" x2="-1" y2="9" stroke="#e4c58f" strokeWidth="1.6" />
              <line x1="1" y1="0" x2="1" y2="9" stroke="#fff3d1" strokeWidth="1" />
              <g
                className={animClass}
                style={{ animationDelay: bulb.delay, animationDuration: bulb.duration }}
              >
                <rect
                  x="-5.2"
                  y="7"
                  width="10.4"
                  height="12"
                  rx="2.4"
                  fill="rgba(255,250,232,0.92)"
                  stroke="rgba(218,165,72,0.75)"
                  strokeWidth="0.9"
                />
                <circle
                  cx="0"
                  cy="31"
                  r="16.2"
                  fill="url(#crystalGlobeMob)"
                  stroke="rgba(228,170,66,0.8)"
                  strokeWidth="0.8"
                />
                <circle cx="0" cy="31" r="14.6" fill="url(#bubblePatternMob)" opacity="0.7" />
                <rect
                  x="-2.2"
                  y="19"
                  width="4.4"
                  height="13"
                  rx="2.2"
                  fill="#ffffff"
                  className="animate-bulb-core"
                  style={{ animationDelay: bulb.delay, animationDuration: bulb.duration }}
                />
                <path
                  d="M -9 24 A 11 11 0 0 1 -3 18.5"
                  fill="none"
                  stroke="rgba(255,255,255,0.9)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

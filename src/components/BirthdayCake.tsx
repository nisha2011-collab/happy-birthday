import React from 'react';

interface BirthdayCakeProps {
  cakeWasCut: boolean;
  wishWasMade: boolean;
}

export const BirthdayCake: React.FC<BirthdayCakeProps> = ({ cakeWasCut, wishWasMade }) => {
  const showFlames = !wishWasMade && !cakeWasCut;
  const candlePositions = [98, 130, 162];

  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      <svg
        viewBox="0 0 260 205"
        className="w-56 sm:w-64 h-auto overflow-visible"
        role="img"
        aria-label={
          cakeWasCut
            ? 'A cut pink and cream birthday cake ready to share'
            : wishWasMade
              ? 'A birthday cake with candles gently blown out'
              : 'A decorated pink and cream birthday cake with three glowing candles'
        }
      >
        <defs>
          <radialGradient id="candleHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffea9f" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#ffbe4f" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#ffbe4f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cakePlate" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f3e7ea" />
            <stop offset="50%" stopColor="#fffdfb" />
            <stop offset="100%" stopColor="#e8d6dc" />
          </linearGradient>
          <linearGradient id="frostingBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff7f9" />
            <stop offset="100%" stopColor="#f7dce6" />
          </linearGradient>
          <linearGradient id="berryDrip" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e480a7" />
            <stop offset="100%" stopColor="#c4517f" />
          </linearGradient>
          <linearGradient id="goldStand" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d9aa66" />
            <stop offset="50%" stopColor="#f7dca4" />
            <stop offset="100%" stopColor="#c9934c" />
          </linearGradient>
          <linearGradient id="spongeFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f4c7d6" />
            <stop offset="35%" stopColor="#fff4f0" />
            <stop offset="65%" stopColor="#f4c7d6" />
            <stop offset="100%" stopColor="#fae2c4" />
          </linearGradient>
        </defs>

        {/* Ground soft shadow */}
        <ellipse cx="130" cy="193" rx="88" ry="8" fill="rgba(128, 66, 92, 0.12)" />

        {/* Gold ceramic pedestal stand */}
        <path
          d="M 102 184 L 158 184 L 146 168 L 114 168 Z"
          fill="url(#goldStand)"
        />
        <ellipse cx="130" cy="186" rx="34" ry="5" fill="#d9a65d" />
        <ellipse cx="130" cy="166" rx="92" ry="11" fill="url(#cakePlate)" stroke="#e6d3d9" strokeWidth="1.2" />

        {/* Center glowing heart & sparkle revealed when cake is cut */}
        <g
          style={{
            opacity: cakeWasCut ? 1 : 0,
            transform: cakeWasCut ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.75)',
            transformOrigin: '130px 120px',
            transition: 'opacity 550ms ease 200ms, transform 650ms cubic-bezier(0.16, 1, 0.3, 1) 180ms',
          }}
        >
          <text
            x="130"
            y="124"
            textAnchor="middle"
            fontSize="24"
            fill="#d05686"
          >
            ♡
          </text>
          <text x="130" y="96" textAnchor="middle" fontSize="13" fill="#e0a43b">
            ✦
          </text>
        </g>

        {/* LEFT HALF OF CAKE */}
        <g
          style={{
            transform: cakeWasCut ? 'translate(-22px, -4px) rotate(-5deg)' : 'translate(0px, 0px) rotate(0deg)',
            transformOrigin: '100px 150px',
            transition: 'transform 820ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Sponge base inside cut edge */}
          {cakeWasCut && (
            <path
              d="M 130 92 L 130 162 L 116 154 L 116 92 Z"
              fill="url(#spongeFill)"
              opacity="0.98"
            />
          )}
          {/* Main left body */}
          <path
            d="M 60 98 L 60 156 Q 60 164 130 164 L 130 92 Q 70 92 60 98 Z"
            fill="url(#frostingBody)"
            stroke="#edd2dc"
            strokeWidth="1"
          />
          {/* Subtle sponge stripe */}
          <path
            d="M 60 130 Q 95 135 130 135 L 130 142 Q 95 142 60 137 Z"
            fill="#f2bdd1"
            opacity="0.55"
          />
          {/* Left berry ganache drip */}
          <path
            d="M 60 95 Q 92 90 130 92 L 130 107 C 122 107 122 121 114 121 C 106 121 106 108 98 108 C 90 108 90 124 82 124 C 74 124 74 109 66 109 C 62 109 60 106 60 102 Z"
            fill="url(#berryDrip)"
          />
          {/* Top frosting rim left */}
          <path
            d="M 60 96 Q 60 88 130 88 L 130 96 Q 76 96 60 96 Z"
            fill="#fff8fa"
          />
          {/* Pearl frosting dots */}
          <circle cx="72" cy="157" r="4" fill="#fffdfd" stroke="#edd2dc" strokeWidth="0.8" />
          <circle cx="84" cy="159" r="4" fill="#fffdfd" stroke="#edd2dc" strokeWidth="0.8" />
          <circle cx="96" cy="160.5" r="4" fill="#fffdfd" stroke="#edd2dc" strokeWidth="0.8" />
          <circle cx="108" cy="161" r="4" fill="#fffdfd" stroke="#edd2dc" strokeWidth="0.8" />
          <circle cx="120" cy="161.5" r="4" fill="#fffdfd" stroke="#edd2dc" strokeWidth="0.8" />
          {/* Golden & rose sprinkles */}
          <circle cx="86" cy="96" r="1.8" fill="#f3be4e" />
          <circle cx="104" cy="94" r="1.8" fill="#fff6df" />
          <circle cx="118" cy="97" r="1.8" fill="#f3be4e" />
        </g>

        {/* RIGHT HALF OF CAKE */}
        <g
          style={{
            transform: cakeWasCut ? 'translate(22px, -4px) rotate(5deg)' : 'translate(0px, 0px) rotate(0deg)',
            transformOrigin: '160px 150px',
            transition: 'transform 820ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Sponge base inside cut edge */}
          {cakeWasCut && (
            <path
              d="M 130 92 L 130 162 L 144 154 L 144 92 Z"
              fill="url(#spongeFill)"
              opacity="0.98"
            />
          )}
          {/* Main right body */}
          <path
            d="M 200 98 L 200 156 Q 200 164 130 164 L 130 92 Q 190 92 200 98 Z"
            fill="url(#frostingBody)"
            stroke="#edd2dc"
            strokeWidth="1"
          />
          <path
            d="M 200 130 Q 165 135 130 135 L 130 142 Q 165 142 200 137 Z"
            fill="#f2bdd1"
            opacity="0.55"
          />
          {/* Right berry ganache drip */}
          <path
            d="M 200 95 Q 168 90 130 92 L 130 107 C 138 107 138 122 146 122 C 154 122 154 109 162 109 C 170 109 170 125 178 125 C 186 125 186 110 194 110 C 198 110 200 106 200 102 Z"
            fill="url(#berryDrip)"
          />
          {/* Top frosting rim right */}
          <path
            d="M 200 96 Q 200 88 130 88 L 130 96 Q 184 96 200 96 Z"
            fill="#fff8fa"
          />
          {/* Pearl frosting dots */}
          <circle cx="140" cy="161.5" r="4" fill="#fffdfd" stroke="#edd2dc" strokeWidth="0.8" />
          <circle cx="152" cy="161" r="4" fill="#fffdfd" stroke="#edd2dc" strokeWidth="0.8" />
          <circle cx="164" cy="160.5" r="4" fill="#fffdfd" stroke="#edd2dc" strokeWidth="0.8" />
          <circle cx="176" cy="159" r="4" fill="#fffdfd" stroke="#edd2dc" strokeWidth="0.8" />
          <circle cx="188" cy="157" r="4" fill="#fffdfd" stroke="#edd2dc" strokeWidth="0.8" />
          {/* Golden & rose sprinkles */}
          <circle cx="142" cy="96" r="1.8" fill="#fff6df" />
          <circle cx="160" cy="95" r="1.8" fill="#f3be4e" />
          <circle cx="176" cy="97" r="1.8" fill="#fff6df" />
        </g>

        {/* CANDLES (fade gently upward if cake is cut, show smoke wisps when wished!) */}
        <g
          style={{
            opacity: cakeWasCut ? 0.25 : 1,
            transform: cakeWasCut ? 'translateY(-10px)' : 'translateY(0)',
            transition: 'opacity 500ms ease, transform 600ms ease',
          }}
        >
          {candlePositions.map((cx, i) => (
            <g key={cx}>
              {/* Candle wax body */}
              <rect
                x={cx - 4.5}
                y={56}
                width={9}
                height={34}
                rx={3.5}
                fill={i === 1 ? '#fff7dc' : '#fde2ea'}
                stroke={i === 1 ? '#e8c47a' : '#e6a5bd'}
                strokeWidth="0.9"
              />
              {/* Delicate diagonal stripes */}
              <path
                d={`M ${cx - 4} 66 L ${cx + 4} 61 M ${cx - 4} 76 L ${cx + 4} 71 M ${cx - 4} 86 L ${cx + 4} 81`}
                stroke={i === 1 ? '#ecc267' : '#e17fa5'}
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.7"
              />
              {/* Wick */}
              <line x1={cx} y1={56} x2={cx} y2={49} stroke="#6b4453" strokeWidth="1.6" strokeLinecap="round" />

              {/* Glowing flickering flame */}
              {showFlames && (
                <g>
                  <circle
                    cx={cx}
                    cy={41}
                    r={18}
                    fill="url(#candleHalo)"
                    className="animate-bulb-halo"
                    style={{ animationDelay: `${i * 0.45}s` }}
                  />
                  <g
                    className="animate-candle-flame"
                    style={{ animationDelay: `${i * 0.28}s` }}
                  >
                    <path
                      d={`M ${cx} 28 C ${cx + 6} 36, ${cx + 6} 46, ${cx} 49 C ${cx - 6} 46, ${cx - 6} 36, ${cx} 28 Z`}
                      fill="#f59e2d"
                    />
                    <path
                      d={`M ${cx} 34 C ${cx + 3} 39, ${cx + 3} 45, ${cx} 47 C ${cx - 3} 45, ${cx - 3} 39, ${cx} 34 Z`}
                      fill="#fff6c2"
                    />
                  </g>
                </g>
              )}

              {/* Gentle rising smoke / wish sparkles after blowing */}
              {wishWasMade && !cakeWasCut && (
                <g className="animate-wisp" style={{ animationDelay: `${i * 0.4}s` }}>
                  <circle cx={cx} cy={42} r="3" fill="#e9c8d8" opacity="0.6" />
                  <circle cx={cx + (i === 1 ? 0 : i === 0 ? -3 : 3)} cy={35} r="2.2" fill="#f3be4e" opacity="0.75" />
                </g>
              )}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};

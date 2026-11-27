/* Seated four-armed Shri Ganesh on a lotus — traditional colours, for the opening page. */
import React from 'react';

const G = 'url(#g-gold)';
const SKIN = 'url(#gs-skin)';
const OUT = '#8a3a12';

const Arm = ({ d }) => (
  <>
    <path d={d} fill="none" stroke={OUT} strokeWidth="12.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke="#f2a04a" strokeWidth="10.6" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

export default function GaneshaSeated({ size = 104, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 1.08} viewBox="-100 -112 200 216" role="img" aria-label="Shri Ganesh">
      <defs>
        <radialGradient id="gs-skin" cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#ffc277" />
          <stop offset=".55" stopColor="#f2963e" />
          <stop offset="1" stopColor="#d96a1f" />
        </radialGradient>
        <linearGradient id="gs-dhoti" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e23a4e" />
          <stop offset="1" stopColor="#9e1230" />
        </linearGradient>
        <linearGradient id="gs-petal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#d9466f" />
          <stop offset=".6" stopColor="#f3a2b8" />
          <stop offset="1" stopColor="#fde4ea" />
        </linearGradient>
        <radialGradient id="gs-halo">
          <stop offset="0" stopColor="#ffe3a0" stopOpacity=".75" />
          <stop offset=".6" stopColor="#f4b860" stopOpacity=".25" />
          <stop offset="1" stopColor="#f4b860" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* halo */}
      <circle r="98" fill="url(#gs-halo)" />
      <circle cy="-40" r="62" fill="none" stroke={G} strokeWidth="1.4" />
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} transform={`translate(0 -40) rotate(${i * 15})`} d="M0 -64L2.6 -69 0 -74 -2.6 -69Z" fill={G} />
      ))}

      {/* lotus seat */}
      {[-66, -44, -22, 0, 22, 44, 66].map((x) => (
        <path key={x} transform={`translate(${x} 102) rotate(${x * 0.45})`} d="M0 0C-13 -10 -13 -28 0 -38C13 -28 13 -10 0 0Z" fill="url(#gs-petal)" stroke="#b8325a" strokeWidth=".6" />
      ))}
      <path d="M-80 100Q0 110 80 100" fill="none" stroke={G} strokeWidth="2" />

      {/* raised arms: axe (left) and lotus (right) */}
      <Arm d="M-30 -6L-56 -24 -64 -46" />
      <Arm d="M30 -6L56 -24 64 -46" />
      <path d="M-66 -50L-70 -86" stroke={G} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M-70 -84C-84 -88 -86 -74 -78 -68L-69 -74Z" fill={G} />
      <g transform="translate(66 -58)">
        {[-40, 0, 40].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 4C-5 0 -5 -8 0 -13C5 -8 5 0 0 4Z" fill="url(#gs-petal)" />)}
      </g>
      <circle cx="-64" cy="-47" r="5.6" fill="#f6a24a" stroke={OUT} strokeWidth=".9" />
      <circle cx="64" cy="-47" r="5.6" fill="#f6a24a" stroke={OUT} strokeWidth=".9" />

      {/* lower arms: modak bowl (left) and blessing palm (right) */}
      <Arm d="M-34 6L-52 26 -50 40" />
      <Arm d="M34 6L54 22 58 10" />
      <path d="M-64 42H-36C-38 52 -62 52 -64 42Z" fill={G} />
      <circle cx="-56" cy="38" r="4.4" fill="#fff1d2" /><circle cx="-47" cy="38" r="4.4" fill="#fff1d2" /><circle cx="-51.5" cy="33" r="4.4" fill="#fff1d2" />
      <path d="M52 12C50 2 52 -6 58 -6C64 -6 66 2 64 12Z" fill="#f6a24a" stroke={OUT} strokeWidth=".9" />
      <circle cx="58" cy="4" r="1.8" fill="#c81d3a" />
      {[[-50, 34], [56, 15], [-60, -36], [60, -36]].map(([x, y]) => <circle key={x + '' + y} cx={x} cy={y} r="3" fill="none" stroke={G} strokeWidth="2" />)}

      {/* folded legs in dhoti */}
      <path d="M-62 70C-62 54 -30 50 0 54C30 50 62 54 62 70C62 86 30 92 0 90C-30 92 -62 86 -62 70Z" fill="url(#gs-dhoti)" stroke={G} strokeWidth="2" />
      <path d="M-52 72Q0 62 52 72" fill="none" stroke={G} strokeWidth="1.2" opacity=".8" />
      <ellipse cx="26" cy="80" rx="13" ry="6" fill={SKIN} stroke={OUT} strokeWidth=".8" />

      {/* torso & belly */}
      <path d="M-30 -14C-44 8 -46 44 -22 60H22C46 44 44 8 30 -14Z" fill={SKIN} stroke={OUT} strokeWidth="1" />
      <ellipse cx="0" cy="36" rx="28" ry="22" fill="#ffd29a" opacity=".35" />
      <circle cy="40" r="1.6" fill={OUT} />
      <path d="M-24 -10C-10 14 10 34 26 52" fill="none" stroke="#fff4dc" strokeWidth="1.4" />
      <path d="M-38 58Q0 70 38 58" fill="none" stroke={G} strokeWidth="3.4" />
      <path d="M-22 -8Q0 16 22 -8" fill="none" stroke={G} strokeWidth="3" />
      <path d="M-16 0Q0 22 16 0" fill="none" stroke={G} strokeWidth="1.6" />
      <circle cy="11" r="3.4" fill="#c81d3a" stroke={G} strokeWidth="1.2" />

      {/* ears */}
      <path d="M-14 -56C-40 -78 -66 -60 -60 -34C-55 -14 -32 -10 -18 -26Z" fill={SKIN} stroke={OUT} strokeWidth="1" />
      <path d="M14 -56C40 -78 66 -60 60 -34C55 -14 32 -10 18 -26Z" fill={SKIN} stroke={OUT} strokeWidth="1" />
      <path d="M-20 -52C-38 -66 -54 -54 -51 -38C-48 -26 -34 -24 -24 -32" fill="#e2783a" opacity=".55" />
      <path d="M20 -52C38 -66 54 -54 51 -38C48 -26 34 -24 24 -32" fill="#e2783a" opacity=".55" />
      <path d="M-18 -58C-42 -76 -64 -58 -58 -34C-54 -18 -34 -14 -20 -26" fill="none" stroke={G} strokeWidth="1.6" strokeDasharray="0.1 4" strokeLinecap="round" />
      <path d="M18 -58C42 -76 64 -58 58 -34C54 -18 34 -14 20 -26" fill="none" stroke={G} strokeWidth="1.6" strokeDasharray="0.1 4" strokeLinecap="round" />

      {/* head */}
      <ellipse cx="0" cy="-48" rx="22" ry="22" fill={SKIN} stroke={OUT} strokeWidth="1" />

      {/* crown */}
      <path d="M-20 -62L-18 -82C-12 -94 -6 -100 0 -108C6 -100 12 -94 18 -82L20 -62Z" fill={G} stroke="#8a6428" strokeWidth=".8" />
      <path d="M-21 -64H21M-19 -74H19M-15 -86H15" stroke="#7d5a24" strokeWidth="1" />
      <circle cy="-69" r="3.4" fill="#c81d3a" stroke="#fff1c4" strokeWidth=".8" />
      <circle cx="-11" cy="-69" r="1.8" fill="#1d7a5a" /><circle cx="11" cy="-69" r="1.8" fill="#1d7a5a" />
      <circle cy="-80" r="2.2" fill="#c81d3a" />
      <circle cy="-110" r="2.6" fill={G} />

      {/* face */}
      <path d="M-6 -60Q0 -54 6 -60" fill="none" stroke="#fff4dc" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M0 -60V-52" stroke="#c81d3a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M-15 -51Q-10 -55 -5 -51.5M15 -51Q10 -55 5 -51.5" fill="none" stroke={OUT} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M-15 -46C-12 -49.5 -7 -49.5 -5 -46C-7 -43.5 -12 -43.5 -15 -46Z" fill="#fff" stroke={OUT} strokeWidth=".8" />
      <path d="M15 -46C12 -49.5 7 -49.5 5 -46C7 -43.5 12 -43.5 15 -46Z" fill="#fff" stroke={OUT} strokeWidth=".8" />
      <circle cx="-9" cy="-46" r="2" fill="#2a0c06" /><circle cx="9" cy="-46" r="2" fill="#2a0c06" />

      {/* tusks */}
      <path d="M-8 -34C-9.5 -32 -11 -31 -12.5 -30.5C-11 -32 -10 -34 -9.5 -35.5Z" fill="#fffaf0" stroke={OUT} strokeWidth=".6" />
      <path d="M8 -34C9.5 -32 10.5 -31 11.5 -30.5C10 -31 9 -32 8.5 -33Z" fill="#fffaf0" stroke={OUT} strokeWidth=".6" />

      {/* trunk curling to his left, resting on the belly */}
      <path d="M0 -40C-1 -26 -4 -14 0 -2C4 8 16 10 18 0C19 -6 13 -8 11 -3" fill="none" stroke={OUT} strokeWidth="11.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M0 -40C-1 -26 -4 -14 0 -2C4 8 16 10 18 0C19 -6 13 -8 11 -3" fill="none" stroke="#f39b44" strokeWidth="9.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-4 -30Q0 -28.5 4 -30M-5 -22Q-1 -20.5 3 -22M-4.6 -14Q-0.6 -12.5 3.4 -14M-2.6 -6Q1 -4.5 4.8 -6.4" fill="none" stroke={OUT} strokeWidth=".8" opacity=".7" />
    </svg>
  );
}

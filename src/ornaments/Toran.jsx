/* Marigold toran: swags of genda flowers on a gold rope, mango leaves, and swaying
   strings ending in little brass bells — the classic Indian wedding doorway garland. */
import React from 'react';

const TONES = ['url(#tor-o)', 'url(#tor-y)', 'url(#tor-d)'];
const SW = 100; // width of one swag in viewBox units

function Flower({ x, y, r = 5.4, t = 0 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={TONES[t % 3]} />
      <circle r={r * 0.62} fill="none" stroke="#b4530a" strokeWidth=".7" strokeDasharray="1 1.4" opacity=".55" />
      <circle r={r * 0.25} fill="#c2410c" opacity=".6" />
    </g>
  );
}

function Strand({ x, len, delay, k }) {
  return (
    <g className="tor-strand" style={{ transformOrigin: `${x}px 4px`, animationDelay: `${delay}s` }}>
      <path d={`M${x} 4V${10 + len * 9}`} stroke="#c9a45c" strokeWidth=".8" />
      {Array.from({ length: len }, (_, i) => <Flower key={i} x={x} y={10 + i * 9} r={4.4} t={i + k} />)}
      <circle cx={x} cy={14 + len * 9} r="2.6" fill="#e0405e" />
      <path d={`M${x - 4} ${22 + len * 9}C${x - 4} ${15 + len * 9} ${x + 4} ${15 + len * 9} ${x + 4} ${22 + len * 9}Z`} fill="url(#g-gold)" />
      <circle cx={x} cy={23.4 + len * 9} r="1.2" fill="url(#g-gold)" />
    </g>
  );
}

export default function Toran({ swags = 4, className = '' }) {
  const W = swags * SW;
  const swagPts = (i) => {
    const pts = [];
    for (let j = 1; j < 12; j++) {
      const t = j / 12, x = i * SW + t * SW, y = 6 + Math.sin(t * Math.PI) * 30;
      pts.push([x, y]);
    }
    return pts;
  };
  return (
    <svg className={`toran ${className}`} viewBox={`0 0 ${W} 74`} preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <defs>
        <radialGradient id="tor-o" cx="38%" cy="35%"><stop offset="0" stopColor="#ffd27a" /><stop offset=".55" stopColor="#f7931e" /><stop offset="1" stopColor="#c8570b" /></radialGradient>
        <radialGradient id="tor-y" cx="38%" cy="35%"><stop offset="0" stopColor="#fff1a8" /><stop offset=".55" stopColor="#fbbf24" /><stop offset="1" stopColor="#d48806" /></radialGradient>
        <radialGradient id="tor-d" cx="38%" cy="35%"><stop offset="0" stopColor="#ffb36b" /><stop offset=".55" stopColor="#ea6a12" /><stop offset="1" stopColor="#a8420a" /></radialGradient>
        <linearGradient id="tor-leaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4c8a3f" /><stop offset="1" stopColor="#1f4d2a" /></linearGradient>
      </defs>

      {/* rope */}
      <path d={`M0 4H${W}`} stroke="url(#g-gold)" strokeWidth="2.2" />

      {/* mango leaves along the rope */}
      {Array.from({ length: swags * 4 }, (_, i) => {
        const x = 12.5 + i * (SW / 4);
        return <path key={i} transform={`translate(${x} 4) rotate(${i % 2 ? 8 : -8})`} d="M0 0C-5 6 -5 16 0 24C5 16 5 6 0 0Z" fill="url(#tor-leaf)" stroke="#173b20" strokeWidth=".4" />;
      })}

      {/* swags */}
      {Array.from({ length: swags }, (_, i) => (
        <g key={i}>
          <path d={`M${i * SW} 6Q${i * SW + SW / 2} 66 ${(i + 1) * SW} 6`} fill="none" stroke="#c9a45c" strokeWidth=".7" />
          {swagPts(i).map(([x, y], j) => <Flower key={j} x={x} y={y} t={j + i} />)}
        </g>
      ))}

      {/* hanging strands at each joint */}
      {Array.from({ length: swags + 1 }, (_, i) => (
        <Strand key={i} x={i * SW} len={i % 2 ? 4 : 5} delay={-i * 0.7} k={i} />
      ))}
    </svg>
  );
}

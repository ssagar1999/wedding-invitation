/* Bride placing the varmala around the groom's neck — gold silhouettes with a flower garland. */
import React from 'react';

const G = 'url(#g-gold)';
const FLOWERS = ['#e0405e', '#f5a623', '#fbe7c0'];

function garland(cx, cy, rx, ry, n, rot = 0, from = 0, to = 360) {
  const out = [];
  const r = (rot * Math.PI) / 180;
  for (let i = 0; i <= n; i++) {
    const t = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    const x = rx * Math.cos(t), y = ry * Math.sin(t);
    out.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]);
  }
  return out;
}

export default function Varmala({ className = '' }) {
  // garland being lowered over the groom (back half drawn first, front half after his body)
  const back = garland(92, 44, 13, 5.2, 9, -8, 180, 360);
  const front = garland(92, 48, 13.5, 15, 14, -8, 0, 180);
  const brideG = garland(51, 50, 7.4, 9, 10, 0, 0, 180);

  return (
    <svg className={className} viewBox="0 0 140 110" aria-hidden="true">
      <circle cx="70" cy="58" r="46" fill="url(#g-glow)" opacity=".75" />

      {back.map(([x, y], i) => <circle key={'b' + i} cx={x} cy={y} r="2" fill={FLOWERS[i % 3]} opacity=".85" />)}

      {/* groom: safa with kalgi, sherwani */}
      <path d="M83 37C81 27 89 22 94 23C100 24 103 30 101 37C96 34 88 34 83 37Z" fill={G} />
      <path d="M97 25C98.5 21 101 18.5 103 17C102 20 100.5 22.5 99.5 26Z" fill={G} />
      <circle cx="92" cy="30" r="1.6" fill="#e0405e" />
      <path d="M100 35C106 44 106 58 102 70" fill="none" stroke={G} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M85 38C85 45 88 48 92 48C96 48 99 45 99 38Z" fill={G} />
      <path d="M82 52C85 49 99 49 102 52L106 99H78Z" fill={G} />
      <path d="M92 52V99" stroke="#3a0a16" strokeWidth=".8" opacity=".6" />
      {[58, 66, 74].map((y) => <circle key={y} cx="92" cy={y} r=".9" fill="#3a0a16" opacity=".6" />)}
      <path d="M82 54C78 64 78 72 82 78" fill="none" stroke={G} strokeWidth="5" strokeLinecap="round" />
      <path d="M102 54C106 64 106 72 102 78" fill="none" stroke={G} strokeWidth="5" strokeLinecap="round" />

      {front.map(([x, y], i) => <circle key={'f' + i} cx={x} cy={y} r="2.3" fill={FLOWERS[i % 3]} />)}

      {/* bride: veiled head, lehenga, arms raised holding the garland */}
      <path d="M43 40C42 30 48 25 53 26C58 27 60 33 58 40C60 50 58 60 56 68L42 92 34 96C38 80 42 62 43 40Z" fill="#b8243f" />
      <path d="M43 40C42 30 48 25 53 26C58 27 60 33 58 40" fill="none" stroke={G} strokeWidth="1.2" />
      <path d="M45 39C45 33 49 30 52 30C56 30 58 34 57 39C57 44 54 47 51 47C48 47 45 44 45 39Z" fill={G} />
      <path d="M43 52C46 48 56 48 59 52L60 62H42Z" fill={G} />
      <path d="M42 61H60C64 74 70 88 74 99H28C32 88 38 74 42 61Z" fill="url(#g-rose)" />
      <path d="M29 96H73" stroke={G} strokeWidth="2.4" />
      <path d="M33 92Q51 86 69 92" fill="none" stroke="#3a0a16" strokeWidth=".8" opacity=".55" />
      <path d="M38 80Q51 75 64 80" fill="none" stroke="#3a0a16" strokeWidth=".6" opacity=".45" />
      <path d="M57 53C64 49 72 44 79 41" fill="none" stroke={G} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M56 57C65 55 73 50 80 46" fill="none" stroke={G} strokeWidth="3.4" strokeLinecap="round" />
      {brideG.map(([x, y], i) => <circle key={'g' + i} cx={x} cy={y} r="1.7" fill={FLOWERS[i % 3]} />)}

      {/* falling petals */}
      {[[62, 20, '#f3a2b8'], [74, 14, '#f5a623'], [116, 30, '#f3a2b8'], [30, 34, '#f5a623'], [70, 28, '#fbe7c0']].map(([x, y, c]) => (
        <ellipse key={x + '' + y} cx={x} cy={y} rx="1.8" ry="1.1" fill={c} transform={`rotate(${x} ${x} ${y})`} />
      ))}
    </svg>
  );
}

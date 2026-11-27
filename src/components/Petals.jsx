/* Rose & marigold petals: a gentle continuous drift, plus a big shower when the
   invitation opens (window event `ls-petal-burst`). Sprites are pre-rendered. */
import { useEffect, useRef } from 'react';

const COLORS = [
  ['#ffd0dc', '#e0405e', '#9e1230'], // rose
  ['#ffe0e8', '#f07a98', '#c2335a'], // pink
  ['#fff1a8', '#f7a21e', '#c8570b'], // marigold
  ['#ffd27a', '#f07a12', '#a8420a'], // saffron
  ['#fff6dc', '#f3d9a4', '#c9a45c'], // champagne
];

function sprite([a, b, c]) {
  const w = 28, h = 36, cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const x = cv.getContext('2d');
  const g = x.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, a); g.addColorStop(0.5, b); g.addColorStop(1, c);
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(w / 2, h - 1);
  x.bezierCurveTo(-2, h * 0.62, w * 0.12, 1, w / 2, 3);
  x.bezierCurveTo(w * 0.88, 1, w + 2, h * 0.62, w / 2, h - 1);
  x.fill();
  x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 1;
  x.beginPath(); x.moveTo(w / 2, h - 4); x.quadraticCurveTo(w * 0.45, h / 2, w / 2, 8); x.stroke();
  return cv;
}

export default function Petals() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = ref.current, ctx = cv.getContext('2d');
    const imgs = COLORS.map(sprite);
    let W = 0, H = 0, P = [], raf = 0, running = true;

    const make = (burst) => ({
      x: burst ? W * (0.1 + Math.random() * 0.8) : Math.random() * W,
      y: burst ? -20 - Math.random() * H * 0.6 : -30,
      s: (burst ? 9 : 7) + Math.random() * 9,
      vy: (burst ? 1.4 : 0.55) + Math.random() * (burst ? 1.8 : 0.6),
      vx: (Math.random() - 0.5) * (burst ? 1.6 : 0.4),
      rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.05,
      flip: Math.random() * 6.28, vf: 0.03 + Math.random() * 0.05,
      sway: Math.random() * 6.28,
      img: (Math.random() * imgs.length) | 0,
      ambient: !burst,
    });
    const ambientMax = () => (W < 600 ? 9 : 16);

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const burst = () => { for (let i = 0; i < (W < 600 ? 70 : 120); i++) P.push(make(true)); };

    const loop = () => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      if (P.filter((p) => p.ambient).length < ambientMax() && Math.random() < 0.02) P.push(make(false));
      P = P.filter((p) => p.y < H + 40);
      for (const p of P) {
        p.sway += 0.02; p.flip += p.vf; p.rot += p.vr;
        p.x += p.vx + Math.sin(p.sway) * 0.6; p.y += p.vy;
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.flip));
        ctx.globalAlpha = p.ambient ? 0.75 : 0.92;
        ctx.drawImage(imgs[p.img], -p.s / 2, -p.s * 0.64, p.s, p.s * 1.28);
        ctx.restore();
      }
      raf = requestAnimationFrame(loop);
    };
    const vis = () => { running = !document.hidden; cancelAnimationFrame(raf); if (running) loop(); };

    resize(); loop();
    window.addEventListener('resize', resize);
    window.addEventListener('ls-petal-burst', burst);
    document.addEventListener('visibilitychange', vis);
    return () => {
      running = false; cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('ls-petal-burst', burst);
      document.removeEventListener('visibilitychange', vis);
    };
  }, []);

  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}

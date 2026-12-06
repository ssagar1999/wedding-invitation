import React, { useEffect, useRef, useState } from 'react';
import { Palette, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

/* Jewel-tone grounds; gold ornament stays the same in every theme.
   Swatch = [deep, rich] colours of that theme. Keep ids in sync with styles.css. */
export const THEMES = [
  { id: 'maroon', name: 'Maroon', sw: ['#22060e', '#6a1730'], meta: '#2a0710' },
  { id: 'rani', name: 'Rani Pink', sw: ['#26061d', '#a3237a'], meta: '#320826' },
  { id: 'emerald', name: 'Emerald', sw: ['#041a15', '#1f7a5b'], meta: '#06231c' },
  { id: 'midnight', name: 'Midnight', sw: ['#070e24', '#2c4a9a'], meta: '#0a142f' },
  { id: 'peacock', name: 'Peacock', sw: ['#031b20', '#1b8294'], meta: '#05242a' },
  { id: 'aubergine', name: 'Aubergine', sw: ['#160a23', '#653091'], meta: '#1d0d2e' },
];
const KEY = 'ls_theme';

export function applyTheme(id) {
  const t = THEMES.find((x) => x.id === id) || THEMES[0];
  const root = document.documentElement;
  if (t.id === 'maroon') delete root.dataset.theme; else root.dataset.theme = t.id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.meta);
  try { localStorage.setItem(KEY, t.id); } catch {}
}

export default function ThemePicker({ show }) {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [cur, setCur] = useState(() => { try { return localStorage.getItem(KEY) || 'maroon'; } catch { return 'maroon'; } });
  const wrap = useRef(null);

  // gentle one-time nudge so guests discover the colours
  useEffect(() => {
    if (!show) return;
    let seen = false; try { seen = !!localStorage.getItem(KEY + '_seen'); } catch {}
    if (seen) return;
    const t1 = setTimeout(() => setHint(true), 6000), t2 = setTimeout(() => setHint(false), 12000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [show]);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!wrap.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [open]);

  const pick = (id) => {
    setCur(id);
    if (document.startViewTransition) document.startViewTransition(() => applyTheme(id));
    else applyTheme(id);
  };

  if (!show) return null;
  return (
    <div className="theme-picker" ref={wrap}>
      <AnimatePresence>
        {open && (
          <motion.div className="theme-sheet" role="dialog" aria-label="Choose a colour theme"
            initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow">Dress the invitation in</p>
            <h4>your favourite colour</h4>
            <div className="swatches">
              {THEMES.map((t) => (
                <button key={t.id} className={`swatch ${cur === t.id ? 'on' : ''}`} onClick={() => pick(t.id)} aria-pressed={cur === t.id}>
                  <span className="swatch-dot" style={{ background: `radial-gradient(circle at 35% 30%, ${t.sw[1]}, ${t.sw[0]} 75%)` }} />
                  <span className="swatch-name">{t.name}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {hint && !open && <span className="theme-hint">Try other colours</span>}
      <button className="theme-btn" aria-expanded={open} aria-label="Change colour theme"
        onClick={() => { setOpen((o) => !o); setHint(false); try { localStorage.setItem(KEY + '_seen', '1'); } catch {} }}>
        {open ? <X size={20} strokeWidth={1.4} /> : <Palette size={20} strokeWidth={1.4} />}
      </button>
    </div>
  );
}

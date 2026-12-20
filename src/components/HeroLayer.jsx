'use client';
import { useEffect, useRef } from 'react';

// Holds the hero photo. After first paint and only on capable screens it loads Motion and moves the photo a
// little slower than the page (parallax). Without it, or under reduced motion, the photo simply stays put.
export default function HeroLayer({ children }) {
  const layer = useRef(null);

  useEffect(() => {
    const el = layer.current;
    const host = el && el.closest('section');
    if (!el || !host) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 899px)').matches;
    const conn = navigator.connection || {};
    const weak = conn.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    if (reduced || small || weak) return;

    let stop = () => {};
    let cancelled = false;
    const start = async () => {
      const { animate, scroll } = await import('motion');
      if (cancelled) return;
      const anim = animate(el, { transform: ['translateY(0px)', 'translateY(90px)'] }, { ease: 'linear' });
      stop = scroll(anim, { target: host, offset: ['start start', 'end start'] });
    };
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200));
    const cancelIdle = window.cancelIdleCallback || clearTimeout;
    const run = () => { const h = idle(start, { timeout: 3000 }); return () => cancelIdle(h); };
    let undo = () => {};
    if (document.readyState === 'complete') undo = run();
    else { const onLoad = () => { undo = run(); }; window.addEventListener('load', onLoad, { once: true }); undo = () => window.removeEventListener('load', onLoad); }
    return () => { cancelled = true; undo(); stop(); };
  }, []);

  return <div className="ts-hero-img" ref={layer}>{children}</div>;
}

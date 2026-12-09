'use client';
import { useEffect, useRef } from 'react';

// A drifting network of nodes that links up to the cursor. Static when motion is reduced.
export default function Neural() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, on = true;
    const m = { x: -999, y: -999 };
    let nodes = [];
    const size = () => {
      const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round(Math.min(90, (w * h) / 14000));
      nodes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const L = 130;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!still) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1; }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, dd = Math.hypot(dx, dy);
          if (dd < L) { ctx.strokeStyle = `rgba(143,187,224,${(1 - dd / L) * .35})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const md = Math.hypot(a.x - m.x, a.y - m.y);
        if (md < 180) { ctx.strokeStyle = `rgba(230,226,218,${(1 - md / 180) * .6})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(m.x, m.y); ctx.stroke(); }
        ctx.fillStyle = md < 180 ? '#E6E2DA' : 'rgba(159,190,224,.85)';
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!still && on) raf = requestAnimationFrame(draw);
    };
    const host = cv.parentElement;
    const move = (e) => { const r = cv.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; if (still) draw(); };
    const leave = () => { m.x = m.y = -999; if (still) draw(); };
    const io = new IntersectionObserver(([en]) => { on = en.isIntersecting; cancelAnimationFrame(raf); if (on) draw(); });
    size(); draw(); io.observe(cv);
    host.addEventListener('pointermove', move); host.addEventListener('pointerleave', leave);
    window.addEventListener('resize', size);
    return () => { cancelAnimationFrame(raf); io.disconnect(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); window.removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} className="neural" aria-hidden="true" />;
}

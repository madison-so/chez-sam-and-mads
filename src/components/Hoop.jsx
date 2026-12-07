import { useEffect, useRef, useState } from 'react';
import { MOTIFS, ORDER, sample, fabric, stitch } from '../art/stitch.js';
import { reduceMotion } from '../data/events.js';

const N = 72; // stitches across the hoop

/* The embroidery hoop: stitches each café motif one X at a time, holds, unpicks, moves on. Tap to skip. */
export default function Hoop() {
  const canvasRef = useRef(null);
  const nextRef = useRef(() => {});
  const [label, setLabel] = useState(MOTIFS[ORDER[0]].label);

  useEffect(() => {
    const cv = canvasRef.current;
    const gx = cv.getContext('2d');
    const reduce = reduceMotion();
    let W = 0, cell = 0, fab = null, done = null, dg = null, stitches = [], phase = 'stitch', t0 = 0, mi = 0;
    let visible = true, raf = 0, alive = true;

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.round(cv.clientWidth * dpr);
      if (!W) return;
      cv.width = cv.height = W; cell = W / N; fab = fabric(W, cell, N);
      done = document.createElement('canvas'); done.width = done.height = W; dg = done.getContext('2d');
      const now = performance.now();
      stitches.forEach(s => {
        if (phase !== 'unpick' && now - s.t >= 240) { s.baked = true; stitch(dg, s, cell, 1, 1); } else s.baked = false;
      });
      frame();
    }
    function start(key) {
      stitches = sample(key, N);
      const now = performance.now(), dur = reduce ? 0 : 4600, step = dur / stitches.length;
      stitches.forEach((s, i) => { s.t = now + i * step; s.baked = reduce; });
      phase = 'stitch'; t0 = now;
      if (dg) { dg.clearRect(0, 0, W, W); if (reduce) stitches.forEach(s => stitch(dg, s, cell, 1, 1)); }
      setLabel(MOTIFS[key].label);
    }
    function frame() {
      if (!W) return;
      const now = performance.now();
      gx.drawImage(fab, 0, 0); gx.drawImage(done, 0, 0);
      if (phase === 'stitch') {
        let all = true;
        for (const s of stitches) {
          if (s.baked) continue;
          const p = (now - s.t) / 240;
          if (p < 0) { all = false; continue; }
          if (p >= 1) { s.baked = true; stitch(dg, s, cell, 1, 1); stitch(gx, s, cell, 1, 1); }
          else { all = false; stitch(gx, s, cell, p, 1); }
        }
        if (all && !reduce) { phase = 'hold'; t0 = now; }
      } else if (phase === 'hold' && now - t0 > 3400) {
        phase = 'unpick'; t0 = now; dg.clearRect(0, 0, W, W);
        stitches.forEach(s => { s.u = now + Math.random() * 900; });
      } else if (phase === 'unpick') {
        gx.drawImage(fab, 0, 0);
        let left = 0;
        for (const s of stitches) {
          const q = 1 - (now - s.u) / 220;
          if (q <= 0) continue;
          left++; stitch(gx, s, cell, 1, Math.min(1, q));
        }
        if (!left) { mi = (mi + 1) % ORDER.length; start(ORDER[mi]); }
      }
    }
    function loop() { frame(); raf = alive && visible && !document.hidden && !reduce ? requestAnimationFrame(loop) : 0; }
    function kick() { if (alive && !raf && !reduce) raf = requestAnimationFrame(loop); }

    nextRef.current = () => { mi = (mi + 1) % ORDER.length; start(ORDER[mi]); if (reduce) frame(); kick(); };

    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); });
    io.observe(cv);
    const ro = new ResizeObserver(size);
    document.addEventListener('visibilitychange', kick);

    const go = () => { if (!alive) return; start(ORDER[0]); size(); ro.observe(cv); kick(); };
    (document.fonts?.ready ?? Promise.resolve()).then(go);

    return () => {
      alive = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', kick);
    };
  }, []);

  return (
    <div className="hoopcol">
      <div className="hoop" role="img" title="tap to stitch the next one" onClick={() => nextRef.current()}
        aria-label="An embroidery hoop where little cross-stitches stitch each café's motif, one after another">
        <canvas ref={canvasRef} />
      </div>
      <svg className="needle" viewBox="0 0 110 120" aria-hidden="true">
        <path d="M8 6 C 40 30, 10 60, 46 76 S 86 86, 92 110" fill="none" stroke="#d4703c" strokeWidth="3" strokeLinecap="round" />
        <path d="M88 102 L104 118" stroke="#a7a7b0" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div className="tag" aria-live="polite">now stitching: <span>{label}</span></div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { dood } from '../art/doodles.js';
import { staticStitch } from '../art/stitch.js';
import { ovalMarkup, OVAL_W, OVAL_H } from '../art/frames.js';
import { FILTERS } from '../art/filters.js';

/* Hidden SVG with the shared filters (crayon, paper, glaze...). Rendered once at the top of the app. */
export function SvgFilters() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: FILTERS }} />
  );
}

/* A crayon line doodle: apple, teapot, mug, jam, candle... */
export function Doodle({ name, className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: dood(name) }} />
  );
}

/* The hand-cut scalloped frame */
export function Oval({ seed }) {
  return (
    <svg className="oval" viewBox={`0 0 ${OVAL_W} ${OVAL_H}`} preserveAspectRatio="none" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ovalMarkup(seed) }} />
  );
}

/* A small, fully stitched cross-stitch picture (used in empty mugs, photo spots, the pop-up) */
export function StitchIcon({ motif, n = 36 }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let t;
    const paint = () => staticStitch(cv, motif, n);
    paint();
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(paint, 150); });
    ro.observe(cv);
    return () => { ro.disconnect(); clearTimeout(t); };
  }, [motif, n]);
  return <canvas ref={ref} />;
}

/* A sheep that wanders the lawn and says something when you pet it */
const BAA = ['baa!', 'baaa~', 'mehh', '*munch*', 'hi!'];
function Sheep({ t, dl }) {
  const [hops, setHops] = useState(0);
  const [bubbles, setBubbles] = useState([]);
  const pet = () => {
    const id = Date.now() + Math.random();
    setHops(h => h + 1);
    setBubbles(b => [...b, { id, text: BAA[(Math.random() * BAA.length) | 0] }]);
    setTimeout(() => setBubbles(b => b.filter(x => x.id !== id)), 1200);
  };
  return (
    <button className={'sheep' + (hops ? ' baa' : '')} style={{ '--t': `${t}s`, '--dl': `${dl}s` }}
      aria-label="Pet the sheep" onClick={pet}>
      <span className="f">
        <span className="b" key={hops}>
          <span className="wool" /><span className="sh" /><span className="leg a" /><span className="leg b2" />
        </span>
      </span>
      {bubbles.map(b => <span className="bubble" key={b.id}>{b.text}</span>)}
    </button>
  );
}

function Tuft({ left }) {
  return (
    <svg className="tuft" style={{ left: `${left}%` }} viewBox="0 0 34 20" aria-hidden="true">
      <path d="M4 19 Q6 10 3 4 M10 19 Q11 8 13 2 M17 19 Q17 11 20 6 M23 19 Q26 12 31 9" stroke="#9cad60"
        strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* A strip of lawn with grass tufts and a little flock: flock = [[walk seconds, delay], ...] */
export function Lawn({ className, flock }) {
  return (
    <div className={className}>
      {[8, 27, 51, 73, 92].map(x => <Tuft key={x} left={x} />)}
      {flock.map(([t, dl], i) => <Sheep key={i} t={t} dl={dl} />)}
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { Oval, Lawn } from './bits.jsx';
import { media } from '../data/events.js';

/* "à bientôt, sam & mads" in crayon. The handwriting font has no accented letters,
   so the grave and circumflex are drawn by hand over the plain a and o. */
function Bye() {
  const svgRef = useRef(null), textRef = useRef(null), accRef = useRef(null);
  useEffect(() => {
    let alive = true;
    const draw = () => {
      if (!alive) return;
      try {
        const t = textRef.current, a = t.getExtentOfChar(0), o = t.getExtentOfChar(7), top = 60 - 64 * 0.47;
        const ac = a.x + a.width * 0.5, oc = o.x + o.width * 0.5;
        accRef.current.setAttribute('d',
          `M${ac - 5} ${top - 15} Q${ac - 1} ${top - 11} ${ac + 3} ${top - 5} M${oc - 8} ${top - 4} Q${oc - 3} ${top - 10} ${oc} ${top - 14} Q${oc + 3} ${top - 10} ${oc + 8} ${top - 4}`);
        const bb = svgRef.current.querySelector('g').getBBox();
        svgRef.current.setAttribute('viewBox', `${bb.x - 8} ${bb.y - 8} ${bb.width + 16} ${bb.height + 16}`);
      } catch (_) { /* not laid out yet */ }
    };
    (document.fonts?.load ? document.fonts.load('700 64px Gaegu').catch(() => {}) : Promise.resolve()).then(draw);
    return () => { alive = false; };
  }, []);
  const font = { fontFamily: 'Gaegu, cursive', fontWeight: 700, fontSize: 64 };
  return (
    <h2 aria-label="à bientôt, sam & mads">
      <svg ref={svgRef} viewBox="0 0 600 140" aria-hidden="true">
        <g filter="url(#crayontext)" fill="#74563a" stroke="#74563a" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round">
          <text ref={textRef} x="300" y="60" textAnchor="middle" stroke="none" style={font}>a bientot,</text>
          <text x="300" y="128" textAnchor="middle" stroke="none" style={font}>sam &amp; mads</text>
          <path ref={accRef} fill="none" d="" />
        </g>
      </svg>
    </h2>
  );
}

export default function Footer({ onReplay }) {
  return (
    <footer className="band gingham">
      <div className="fstage">
        <Oval />
        <img src={media('logo.webp')} alt="" />
        <Bye />
      </div>
      <p>made at home, with love and too many snacks, by Sam &amp; Mads</p>
      <button className="again" onClick={onReplay}>step outside &amp; come back in</button>
      <Lawn className="lawn2" flock={[[30, -12], [40, -3], [52, -38]]} />
    </footer>
  );
}

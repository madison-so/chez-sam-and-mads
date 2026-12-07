import { useEffect, useRef, useState } from 'react';
import { Doodle } from './bits.jsx';
import { TILE_ART, LAYOUT } from '../art/tiles.js';
import { EVENTS, reduceMotion } from '../data/events.js';

/* The backsplash: 20 painted tiles. Each hints at one café; tap it and it flips to reveal that café's invite. */
export default function Invites({ onOpen, activeTile }) {
  const [idle, setIdle] = useState(null); // a tile that flips by itself now and then
  const refs = useRef([]);

  useEffect(() => {
    if (reduceMotion()) return;
    let off;
    const id = setInterval(() => {
      if (document.hidden) return;
      const visible = refs.current.map((el, k) => (el && el.offsetParent ? k : -1)).filter(k => k >= 0 && k !== activeTile);
      const k = visible[(Math.random() * visible.length) | 0];
      if (k == null) return;
      setIdle(k);
      off = setTimeout(() => setIdle(null), 2200);
    }, 3200);
    return () => { clearInterval(id); clearTimeout(off); };
  }, [activeTile]);

  const open = k => onOpen(LAYOUT[k][0], k);

  return (
    <section className="splash" id="invites" aria-label="The invites, set into the backsplash">
      <div className="head">
        <h2><Doodle name="candle" />the invites</h2>
        <span className="note">hidden in the backsplash, tap any tile to find one</span>
      </div>
      <div className="wall">
        <div className="tiles">
          {TILE_ART.map((art, k) => {
            const e = EVENTS[LAYOUT[k][0]];
            const on = activeTile === k || idle === k;
            return (
              <button key={k} ref={el => (refs.current[k] = el)} className={'tile' + (on ? ' on' : '')}
                aria-label={`Painted tile, turn it over to see the ${e.name} invite`} onClick={() => open(k)}>
                <span className="tin">
                  <svg viewBox="0 0 100 100" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />
                  <span className="back"><img src={e.poster || e.invite} alt="" loading="lazy" /></span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="counter" aria-hidden="true" />
      </div>
    </section>
  );
}

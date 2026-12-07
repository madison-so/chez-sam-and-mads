import { useRef, useState } from 'react';
import { Doodle, StitchIcon } from './bits.jsx';
import { cmag, MG } from '../art/magnets.js';
import { EVENTS, PHOTOS } from '../data/events.js';

/* glaze, lettering, clay rim, tilt, shape, text shadow for the "sort" magnets */
const SORT = [
  ['#efe9da', '#2e211b', '#cdb995', '-2deg', '18px 14px 16px 12px', 'rgba(255,255,255,.7)'],
  ['#566f8c', '#fffaf0', '#cdb995', '2deg', '26px 26px 10px 10px', 'rgba(0,0,0,.35)'],
  ['#b45a2e', '#fff6ea', '#d8b48f', '-1.5deg', '14px 20px 12px 18px', 'rgba(0,0,0,.3)'],
  ['#b3c99a', '#1f2a17', '#cdb995', '1.5deg', '20px 12px 18px 14px', 'rgba(255,255,255,.55)'],
  ['#62323c', '#fff3e4', '#c9ab8f', '-2.5deg', '12px 16px 20px 14px', 'rgba(0,0,0,.35)'],
];
const magnetStyle = ([gz, ink, rim, rt, br, ts], i = 0) =>
  ({ '--gz': gz, '--ink2': ink, '--rim': rim, '--rt': rt, '--br': br, '--ts': ts, '--sx': `${i * 37}px`, '--sy': `${i * 23}px` });

/* the photo magnets are built once so their glaze ids stay stable */
const PHOTO_MAGNETS = PHOTOS.map((_, k) => { const mg = MG[(k * 5) % MG.length]; return cmag(mg, mg[0] === 'drop'); });
/* a few loose magnets on the door: [magnet, position, tilt, has a face, hide on phones] */
const LOOSE = [
  [2, { bottom: 26, right: 170 }, 10, 0, 'hm'],
  [9, { bottom: 20, right: 72 }, -8, 1, ''],
  [11, { bottom: 24, left: '46%' }, 14, 0, 'hm'],
  [12, { bottom: 34, left: '30%' }, -12, 0, 'hm'],
].map(([i, pos, r, face, cl]) => ({ html: cmag(MG[i], !!face), pos, r, cl }));

function LooseMagnet({ m }) {
  const wiggle = ev => { const b = ev.currentTarget; b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig'); };
  return (
    <button className={`deco ${m.cl}`} style={{ ...m.pos, '--mr': `${m.r}deg` }}
      aria-label="a ceramic magnet" onClick={wiggle} dangerouslySetInnerHTML={{ __html: m.html }} />
  );
}

/* The fridge door: photos held up by handmade magnets. Sort by café, drag them around, tap to look closer. */
export default function Fridge({ onOpen }) {
  const [filter, setFilter] = useState('all');
  const [offsets, setOffsets] = useState({}); // k -> {dx, dy}
  const [dragging, setDragging] = useState(null);
  const drag = useRef(null);

  const down = (ev, k) => {
    const o = offsets[k] || { dx: 0, dy: 0 };
    drag.current = { k, x: ev.clientX, y: ev.clientY, ...o, moved: false, mouse: ev.pointerType !== 'touch' };
    if (drag.current.mouse) ev.currentTarget.setPointerCapture(ev.pointerId);
  };
  const move = ev => {
    const d = drag.current;
    if (!d || !d.mouse) return;
    const mx = ev.clientX - d.x, my = ev.clientY - d.y;
    if (Math.hypot(mx, my) > 5 && !d.moved) { d.moved = true; setDragging(d.k); }
    if (d.moved) setOffsets(o => ({ ...o, [d.k]: { dx: d.dx + mx, dy: d.dy + my } }));
  };
  const up = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null; setDragging(null);
    if (!d.moved) onOpen(d.k);
  };

  return (
    <section className="band" id="photos">
      <div className="wrap">
        <div className="head">
          <h2><Doodle name="jam" />the fridge door</h2>
          <span className="note">photo placeholders for now. drag them around with a mouse, tap to look closer</span>
        </div>
        <div className="fridge">
          <div className="sortrow">
            <span className="card">sort the fridge:</span>
            <span className="chips" role="group" aria-label="Filter photos by café" style={{ display: 'contents' }}>
              {[{ id: 'all', name: 'everything' }, ...EVENTS].map((e, i) => (
                <button key={e.id} className="chip cm" aria-pressed={filter === e.id} style={magnetStyle(SORT[i], i)}
                  onClick={() => setFilter(e.id)}>{e.name}</button>
              ))}
            </span>
          </div>
          <div className="board">
            {PHOTOS.map((p, k) => {
              const o = offsets[k];
              const hide = filter !== 'all' && p.e.id !== filter;
              return (
                <figure key={k} className={'pol' + (hide ? ' hide' : '') + (dragging === k ? ' drag' : '')} tabIndex={0} role="button"
                  style={{ '--c': p.e.c, '--m': p.e.m, '--r': `${((k * 37) % 9 - 4) * 1.1}deg`, '--mr': `${(k * 53) % 21 - 10}deg`,
                    ...(o ? { '--dx': `${o.dx}px`, '--dy': `${o.dy}px` } : {}) }}
                  onPointerDown={ev => down(ev, k)} onPointerMove={move} onPointerUp={up}
                  onKeyDown={ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onOpen(k); } }}>
                  <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: PHOTO_MAGNETS[k] }} />
                  <div className="ph">{p.src ? <img src={p.src} alt="" /> : <StitchIcon motif={p.e.motif} />}</div>
                  <figcaption>{p.e.month.slice(0, 3)} {p.e.date[2]} · no. {p.i}</figcaption>
                </figure>
              );
            })}
          </div>
          <div className="tidy">
            <button className="cm" onClick={() => setOffsets({})}
              style={{ '--gz': '#efe9da', '--ink2': '#2e211b', '--ts': 'rgba(255,255,255,.7)', '--rt': '2deg', '--br': '20px 14px 18px 12px' }}>
              tidy up
            </button>
          </div>
          <div>{LOOSE.map((m, i) => <LooseMagnet key={i} m={m} />)}</div>
        </div>
      </div>
    </section>
  );
}

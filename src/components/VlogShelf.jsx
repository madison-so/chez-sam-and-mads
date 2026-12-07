import { useRef } from 'react';
import { Doodle, StitchIcon } from './bits.jsx';
import { CER, TOP_ROW, SLOTS } from '../art/ceramics.js';
import { EVENTS, daysTo, fmt } from '../data/events.js';

/* One vlog mug sitting in its cubby, with its label taped to the shelf edge. */
function VlogMug({ i, isEnd, onOpen }) {
  const e = EVENTS[i];
  const vid = useRef(null);
  const upcoming = daysTo(e) > 0;
  return (
    <button className={'cell vcard' + (isEnd ? '' : ' t') + (i % 2 === 0 ? ' tm' : '')} id={`v-${e.id}`}
      style={{ '--pat': e.pat, '--h': e.h }} aria-label={`Play the ${e.name} vlog`}
      onClick={() => onOpen(i)} onMouseEnter={() => vid.current?.play().catch(() => {})}>
      <span className="steam" aria-hidden="true"><i /><i /><i /></span>
      <span className="ci">
        <span className="frame">
          <span className="scr">
            {e.video ? (
              <video ref={vid} src={e.video} poster={e.vposter || ''} muted loop playsInline preload="none" />
            ) : (
              <>
                <span className="soon">{upcoming ? `brewing… after ${e.month.slice(0, 3)} ${e.date[2]}` : 'vlog coming soon'}</span>
                <StitchIcon motif={e.motif} />
              </>
            )}
            <span className="play" />
          </span>
        </span>
      </span>
      <span className="plank" aria-hidden="true" />
      <span className="label">
        <small>vol. {i + 1} · {e.month}</small>
        <b>{e.name}</b>
        <span className="d">{fmt(e)}, 2026</span>
      </span>
    </button>
  );
}

/* A Sætter-style oak cup shelf: a short top row of little ceramics, then two shelves of four cubbies. */
export default function VlogShelf({ onOpen }) {
  return (
    <section className="band" id="vlogs">
      <div className="wrap">
        <div className="head">
          <h2><Doodle name="mug" />the vlog shelf</h2>
          <span className="note">september's vlog is in, the others slot in as they're edited</span>
        </div>
        <div className="cabinet">
          <div className="back">
            <div className="toprow" aria-hidden="true">
              {TOP_ROW.map((svg, k) => <span key={k} className="cub" dangerouslySetInnerHTML={{ __html: svg }} />)}
              <span className="tab" style={{ left: '25%' }} /><span className="tab" style={{ left: '50%' }} /><span className="tab" style={{ left: '75%' }} />
              <span className="plank" />
            </div>
            <div className="shelf">
              {SLOTS.map((v, k) => {
                const isEnd = k % 4 === 3;
                if (typeof v === 'number') return <VlogMug key={k} i={v} isEnd={isEnd} onOpen={onOpen} />;
                return (
                  <span key={k} className={'cell dec' + (isEnd ? '' : ' t')} aria-hidden="true">
                    {v && <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: CER[v] }} />}
                    <span className="plank" />
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

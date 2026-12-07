import { useEffect, useRef } from 'react';
import { StitchIcon } from './bits.jsx';
import { EVENTS, PHOTOS, daysTo, fmt, isVideo } from '../data/events.js';

/* The pop-up for a vlog, a photo or an invite. view = { kind: 'vlog' | 'photo' | 'invite', i } or null */
export default function Modal({ view, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (view && !d.open) { try { d.showModal(); } catch (_) { d.setAttribute('open', ''); } }
    if (!view && d.open) d.close();
  }, [view]);

  useEffect(() => {
    const d = ref.current;
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, [onClose]);

  let pat = '#a9bdd4', body = null, title = '', sub = '', wide = false;
  if (view?.kind === 'vlog') {
    const e = EVENTS[view.i];
    pat = e.pat; wide = true; title = e.name; sub = `vol. ${view.i + 1} · ${fmt(e)}, 2026`;
    body = e.video
      ? <video src={e.video} poster={e.vposter || ''} controls autoPlay playsInline />
      : <div style={{ aspectRatio: '16/9', width: '100%', display: 'grid', placeItems: 'center', position: 'relative' }}>
          <StitchIcon motif={e.motif} n={34} />
          <span className="msg">{daysTo(e) > 0 ? `this café hasn’t happened yet, the vlog comes after ${fmt(e)}` : 'your vlog will play right here'}</span>
        </div>;
  } else if (view?.kind === 'photo') {
    const p = PHOTOS[view.i];
    pat = p.e.c; title = p.e.name; sub = `${fmt(p.e)} · no. ${p.i}`;
    body = p.src
      ? <img src={p.src} alt="" />
      : <div style={{ aspectRatio: '1', width: '100%', display: 'grid', placeItems: 'center', position: 'relative' }}>
          <StitchIcon motif={p.e.motif} n={34} />
          <span className="msg">photo coming soon</span>
        </div>;
  } else if (view?.kind === 'invite') {
    const e = EVENTS[view.i];
    pat = e.chk; title = `${e.name} invite`; sub = e.note ? `${fmt(e)} · ${e.note}` : `${fmt(e)}, 2026`;
    body = isVideo(e.invite)
      ? <video src={e.invite} poster={e.poster} controls autoPlay loop playsInline />
      : <img src={e.invite} alt={`The ${e.name} invite`} />;
  }

  return (
    <dialog ref={ref} id="modal" className={wide ? 'wide' : ''} aria-labelledby="mTitle"
      onClick={ev => { if (ev.target === ref.current) ref.current.close(); }}>
      <div className="mbody">
        <div className="stage2" style={{ '--pat': pat }}>{body}</div>
        <div className="mrow">
          <div><h3 id="mTitle">{title}</h3><small>{sub}</small></div>
          <button className="x" aria-label="Close" onClick={() => ref.current.close()}>×</button>
        </div>
      </div>
    </dialog>
  );
}

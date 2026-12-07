import { EVENTS, daysTo, media } from '../data/events.js';

const PEGS = [
  { href: '#invites', label: 'invites', y: '3px', rt: '-4deg', pp: '#f6ecda' },
  { href: '#vlogs', label: 'vlogs', y: '9px', rt: '2deg', pp: '#e3ebd6' },
  { href: '#photos', label: 'photos', y: '4px', rt: '-2deg', pp: '#e5ecf3' },
];

/* Logo taped up top-left, paper tags pegged to a line of twine, and a sticky note countdown. */
export default function Header({ onGo }) {
  const next = EVENTS.find(e => daysTo(e) >= 0);
  const d = next ? daysTo(next) : 0;
  return (
    <header>
      <div className="hbar">
        <a className="badge" href="#top" aria-label="Chez Sam & Mads, back to top">
          <img src={media('logo.webp')} alt="" />
        </a>
        <nav aria-label="Rooms of the house">
          <svg className="twine" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 3 Q50 22 100 3" fill="none" stroke="#b08a64" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          </svg>
          {PEGS.map(p => (
            <a key={p.href} className="peg" href={p.href} style={{ '--y': p.y, '--rt': p.rt, '--pp': p.pp }}>{p.label}</a>
          ))}
        </nav>
        {next && (
          <a className="next" href="#vlogs" onClick={ev => { ev.preventDefault(); onGo(next.id); }}>
            {d ? `next café in ${d} day${d > 1 ? 's' : ''}` : 'café today!'}
            <small>{next.name}</small>
          </a>
        )}
      </div>
    </header>
  );
}

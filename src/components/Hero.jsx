import Hoop from './Hoop.jsx';
import { Doodle, Lawn } from './bits.jsx';
import { EVENTS, daysTo, fmt } from '../data/events.js';

/* Welcome section: the stitching hoop, a hello, and a ticket for each café. */
export default function Hero({ onGo }) {
  return (
    <section className="band heroband">
      <Doodle name="apple" className="float" style={{ left: '3%', top: '6%' }} />
      <Doodle name="teapot" className="float" style={{ right: '4%', top: '4%', animationDelay: '-2s' }} />
      <Doodle name="berries" className="float" style={{ left: '47%', top: '3%', animationDelay: '-4s' }} />
      <div className="wrap hero">
        <Hoop />
        <div>
          <div className="hello">pull up a chair,</div>
          <h1>welcome home to Chez Sam &amp; Mads</h1>
          <p>Our little treasure chest from the monthly home cafés, September to December 2026: four cozy evenings, four vlogs, and all the crumbs in between.</p>
          <div className="tickets">
            {EVENTS.map(e => {
              const d = daysTo(e);
              const when = d > 0 ? `${fmt(e)} · in ${d} day${d > 1 ? 's' : ''}` : d === 0 ? 'today!' : fmt(e);
              return (
                <button key={e.id} className="ticket" style={{ '--c': e.c }} onClick={() => onGo(e.id)}>
                  <i /><span><b>{e.name}</b><small>{when}</small></span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <Lawn className="wrap lawn" flock={[[34, -4], [46, -27]]} />
    </section>
  );
}

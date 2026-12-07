import { useState } from 'react';
import { Oval } from './bits.jsx';
import { media, reduceMotion } from '../data/events.js';

/* The front of the house: tap the door, it swings open, and you zoom inside. */
export default function Intro({ onEnter }) {
  const [step, setStep] = useState(''); // '' -> 'open' -> 'open zoom' -> 'open zoom gone'

  const enter = () => {
    if (step) return;
    if (reduceMotion()) { onEnter(); return; }
    setStep('open');
    setTimeout(() => setStep('open zoom'), 850);
    setTimeout(() => setStep('open zoom gone'), 1000);
    setTimeout(onEnter, 2500);
  };

  return (
    <div id="intro" className={'gingham ' + step} role="dialog" aria-label="Welcome">
      <div className="stage">
        <Oval />
        <div className="house">
          <img src={media('logo.webp')} width="1100" height="781"
            alt="Chez Sam & Mads: a crayon house with flowers from the chimney and sheep on the lawn" />
          <button className="door" aria-label="Open the door" onClick={enter}>
            <span className="glow" /><span className="panel" />
          </button>
        </div>
      </div>
      <div className="knock">
        knock knock <span className="arrow">↑</span> tap the door to come in
        <small>the kettle's on</small>
        <button className="enter" onClick={enter}>come on in</button>
      </div>
    </div>
  );
}

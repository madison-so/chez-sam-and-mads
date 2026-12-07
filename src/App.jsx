import { useCallback, useEffect, useState } from 'react';
import { SvgFilters } from './components/bits.jsx';
import Intro from './components/Intro.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Invites from './components/Invites.jsx';
import VlogShelf from './components/VlogShelf.jsx';
import Fridge from './components/Fridge.jsx';
import Footer from './components/Footer.jsx';
import Modal from './components/Modal.jsx';
import { reduceMotion } from './data/events.js';

const toTop = () => {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
};

/* little cross-stitch sparkles wherever you tap on the page */
function useSparkles() {
  useEffect(() => {
    if (reduceMotion()) return;
    const SP = ['#d4703c', '#e8c768', '#9cad60', '#8fa9c8', '#c98f8a'];
    const onDown = ev => {
      if (ev.target.closest('button,a,.pol,dialog,#intro,input')) return;
      for (let k = 0; k < 6; k++) {
        const s = document.createElement('span');
        s.className = 'spark';
        s.style.cssText = `left:${ev.clientX - 5}px;top:${ev.clientY - 5}px;color:${SP[k % 5]}`;
        document.body.append(s);
        const a = k / 6 * Math.PI * 2 + Math.random() * 0.5, d = 28 + Math.random() * 24;
        s.animate(
          [{ transform: 'translate(0,0) scale(.4) rotate(0)', opacity: 1 },
           { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 14}px) scale(1) rotate(90deg)`, opacity: 0 }],
          { duration: 700, easing: 'cubic-bezier(.2,.7,.4,1)' }
        ).onfinish = () => s.remove();
      }
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);
}

export default function App() {
  const [inside, setInside] = useState(false);   // false = standing at the front door
  const [view, setView] = useState(null);        // what the pop-up is showing
  const [activeTile, setActiveTile] = useState(null);

  useSparkles();
  useEffect(() => { try { history.scrollRestoration = 'manual'; } catch (_) {} }, []);
  useEffect(() => { document.body.classList.toggle('locked', !inside); }, [inside]);

  const enter = useCallback(() => { toTop(); setInside(true); requestAnimationFrame(toTop); }, []);
  const replay = useCallback(() => { setInside(false); toTop(); }, []);

  /* scroll to a café's vlog mug and give it a little wiggle */
  const goTo = useCallback(id => {
    const el = document.getElementById('v-' + id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
    el.classList.remove('flash');
    setTimeout(() => el.classList.add('flash'), 450);
    setTimeout(() => el.classList.remove('flash'), 1300);
  }, []);

  const openInvite = (i, tile) => {
    setActiveTile(tile);
    setTimeout(() => setView({ kind: 'invite', i }), reduceMotion() ? 0 : 550);
  };
  const close = () => { setView(null); setActiveTile(null); };

  return (
    <>
      <SvgFilters />
      {!inside && <Intro onEnter={enter} />}
      <Header onGo={goTo} />
      <main id="top">
        <Hero onGo={goTo} />
        <Invites onOpen={openInvite} activeTile={activeTile} />
        <VlogShelf onOpen={i => setView({ kind: 'vlog', i })} />
        <Fridge onOpen={i => setView({ kind: 'photo', i })} />
      </main>
      <Footer onReplay={replay} />
      <Modal view={view} onClose={close} />
    </>
  );
}

import { useEffect, useLayoutEffect, useRef } from 'react';
import { MONTHS } from '../data/books';
import BookArt from './BookArt';
import { clamp, reducedMotion } from '../utils/math';

const DOTS = [[150,330,0],[340,600,120],[250,120,220],[90,760,300],[400,250,360],[260,860,420],[230,470,180]];
const FULL = 'inset(0px 0px 0px 0px round 0px)';
const EASE = 'cubic-bezier(.76,0,.18,1)';

export default function DetailSheet({ book, from, getRect, onClose }) {
  const ref = useRef(null);
  const closing = useRef(false);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    ref.current.animate([{ clipPath: FULL }, { clipPath: getRect() }],
      { duration: reducedMotion() ? 1 : 850, easing: EASE, fill: 'both' }).onfinish = onClose;
  };

  useLayoutEffect(() => {
    const el = ref.current;
    const still = reducedMotion();
    const anims = [el.animate([{ clipPath: from }, { clipPath: FULL }],
      { duration: still ? 1 : 1050, easing: EASE, fill: 'both' })];
    el.querySelectorAll('.line').forEach((line, i) => anims.push(line.animate(
      [{ transform: 'translateY(110%)' }, { transform: 'none' }],
      { duration: still ? 1 : 900, delay: still ? 0 : 620 + i * 75, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' })));
    const circles = el.querySelectorAll('mask circle');
    const start = performance.now() - (still ? 5000 : 0);
    let raf;
    const grow = (now) => {
      let more = false;
      circles.forEach((c, i) => {
        const p = clamp((now - start - 520 - DOTS[i][2]) / 1250, 0, 1);
        c.setAttribute('r', 720 * (1 - (1 - p) ** 3));
        if (p < 1) more = true;
      });
      if (more) raf = requestAnimationFrame(grow);
    };
    grow(performance.now());
    el.querySelector('button').focus();
    return () => { cancelAnimationFrame(raf); anims.forEach((a) => a.cancel()); };
  }, [from]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close();
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const lines = [
    <span className="lbl">{book.author}</span>,
    <h1>{book.title}</h1>,
    <span>{[`${MONTHS[book.month]} 2026`, book.publisher].filter(Boolean).join(', ')}</span>,
    <p>{book.summary}</p>,
  ];

  return (
    <div className="f" id="d" role="dialog" aria-modal="true" ref={ref} style={{ display: 'grid' }}>
      <button id="close" className="lbl" onClick={close}>KAPAT</button>
      <div id="info">{lines.map((l, i) => <div key={i}><div className="line">{l}</div></div>)}</div>
      <svg id="poster" viewBox="0 0 474 730">
        <filter id="ink" x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="120" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <mask id="mk">
          <g filter="url(#ink)" fill="#fff">{DOTS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0" />)}</g>
        </mask>
        <g mask="url(#mk)"><BookArt book={book} /></g>
      </svg>
    </div>
  );
}

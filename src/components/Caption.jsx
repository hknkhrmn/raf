import { useLayoutEffect, useRef } from 'react';
import { MONTHS } from '../data/books';
import { reducedMotion } from '../utils/math';

function MaskText({ id, className = '', text, direction }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const mask = ref.current;
    if (mask.lastChild?.textContent === text) return;
    const dir = direction.current;
    const timing = { duration: reducedMotion() ? 1 : 650, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' };
    for (const old of mask.children) {
      old.animate({ transform: `translateY(${-dir * 105}%)` }, timing).onfinish = () => old.remove();
    }
    const span = document.createElement('span');
    span.textContent = text;
    mask.append(span);
    span.animate([{ transform: `translateY(${dir * 105}%)` }, { transform: 'none' }], timing);
  }, [text, direction]);
  return <div id={id} className={`m ${className}`} ref={ref} />;
}

export default function Caption({ book, direction }) {
  return (
    <div className="f" id="cap">
      <MaskText id="t" text={book.title} direction={direction} />
      <MaskText className="lbl" text={book.author} direction={direction} />
      <i />
      <MaskText text={[`${MONTHS[book.month]} 2026`, book.publisher].filter(Boolean).join(', ')} direction={direction} />
    </div>
  );
}

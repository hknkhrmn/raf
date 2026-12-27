import { MONTHS } from '../data/books';

const pos = (i) => `${(i / 11) * 100}%`;

export default function Timeline({ month, onPick }) {
  const pick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    onPick(Math.round(((e.clientX - r.left) / r.width) * 11));
  };
  return (
    <div className="f" id="line" onClick={pick}>
      {MONTHS.map((m, i) => (
        <span key={m} style={{ left: pos(i) }}>{m.slice(0, 3)}</span>
      ))}
      {MONTHS.map((m, i) => <u key={m + 'u'} className="M" style={{ left: pos(i) }} />)}
      <b id="dot" style={{ left: pos(month), transition: 'left .4s' }} />
    </div>
  );
}

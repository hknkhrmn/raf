import { useCallback, useRef, useState } from 'react';
import { BOOKS, MONTHS } from './data/books';
import useShelf from './hooks/useShelf';
import Shelf from './components/Shelf';
import Caption from './components/Caption';
import Timeline from './components/Timeline';
import Suggest from './components/Suggest';
import DetailSheet from './components/DetailSheet';

export default function App() {
  const shelfRef = useRef(null);
  const stageRef = useRef(null);
  const lockedRef = useRef(false);
  const [active, setActive] = useState(0);
  const [detail, setDetail] = useState(null);

  const [suggesting, setSuggesting] = useState(false);
  // Form açıkken raf klavye ve tekerleğe tepki vermesin.
  const toggleSuggest = useCallback((open) => { lockedRef.current = open; setSuggesting(open); }, []);
  const closeSuggest = useCallback(() => toggleSuggest(false), [toggleSuggest]);

  const shelf = useShelf({
    shelfRef, stageRef, lockedRef,
    onActive: setActive,
    onOpen: (index, from) => { lockedRef.current = true; setDetail({ index, from }); },
  });
  const close = () => { lockedRef.current = false; setDetail(null); };

  return (
    <>
      <header className="f lbl">
        <div>RAF <i /><span className="sub">OKUMA GÜNLÜĞÜM</span></div>
        <div><nav>2026, 12 AY, 12 KİTAP</nav><button className="suggest-btn" onClick={() => toggleSuggest(true)}>2027 İÇİN KİTAP ÖNER</button></div>
      </header>
      <div className="f bg-word" style={{ left: '2.4vw' }}>OKUDUKLARIM</div>
      <div className="f bg-word" style={{ right: '2.4vw' }}>2026</div>
      <div className="f" id="floor" />
      <Shelf shelfRef={shelfRef} stageRef={stageRef} />
      <Caption book={BOOKS[active]} direction={shelf.direction} />
      <button className="f ar" style={{ left: 'calc(50% - min(44vw,290px))' }} onClick={() => shelf.step(-1)} aria-label="Önceki kitap">←</button>
      <button className="f ar" style={{ right: 'calc(50% - min(44vw,290px))' }} onClick={() => shelf.step(1)} aria-label="Sonraki kitap">→</button>
      <Timeline month={BOOKS[active].month} onPick={shelf.goToMonth} />
      <footer className="f lbl">{MONTHS[BOOKS[active].month].toLocaleUpperCase('tr')} 2026</footer>
      {detail && <DetailSheet book={BOOKS[detail.index]} from={detail.from} getRect={shelf.coverClip} onClose={close} />}
      {suggesting && <Suggest onClose={closeSuggest} />}
      <div className="f" id="grain" />
    </>
  );
}

import { memo } from 'react';
import { BOOKS } from '../data/books';
import Book from './Book';

function Shelf({ shelfRef, stageRef }) {
  return (
    <div className="f" id="shelf" ref={shelfRef}>
      <div id="stage" ref={stageRef}>
        {[0, 1, 2].flatMap((copy) => BOOKS.map((b) => <Book key={`${copy}-${b.title}`} book={b} />))}
      </div>
    </div>
  );
}

export default memo(Shelf);
